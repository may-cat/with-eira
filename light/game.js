(()=>{var jZ="187";var vZ=0,SQ=1,yZ=2;var h7=1,hZ=2,R9=3,X7=0,f8=1,i8=2,f7=0,$1=1,Z1=2,jQ=3,vQ=4,fZ=5;var M9=100,bZ=101,xZ=102,gZ=103,pZ=104,lZ=200,mZ=201,dZ=202,uZ=203,cZ=204,nZ=205,sZ=206,iZ=207,oZ=208,aZ=209,rZ=210,tZ=211,eZ=212,J5=213,Q5=214,W5=0,$5=1,Z5=2,yQ=3,K5=4,H5=5,Y5=6,X5=7,U5=0,G5=1,E5=2,C6=0,hQ=1,fQ=2,bQ=3,xQ=4,gQ=5,pQ=6,lQ=7;var K1=301,L9=302,k9=303,EJ=304,V9=1000,D9=1001,qJ=1002,V6=1003,NJ=1004;var b7=1005;var b8=1006,B9=1007;var D6=1008;var B6=1009,q5=1010,N5=1011,H1=1012,mQ=1013,U7=1014,s6=1015,P6=1016,dQ=1017,uQ=1018,x7=1020,F5=35902,O5=35899,R5=1021,M5=1022,i6=1023,z9=1026,G7=1027,L5=1028,cQ=1029,g7=1030,nQ=1031;var sQ=1033,FJ=33776,OJ=33777,RJ=33778,MJ=33779,iQ=35840,oQ=35841,aQ=35842,rQ=35843,tQ=36196,eQ=37492,JW=37496,QW=37488,WW=37489,LJ=37490,$W=37491,ZW=37808,KW=37809,HW=37810,YW=37811,XW=37812,UW=37813,GW=37814,EW=37815,qW=37816,NW=37817,FW=37818,OW=37819,RW=37820,MW=37821,LW=36492,kW=36494,VW=36495,DW=36283,BW=36284,kJ=36285,zW=36286;var wW=2300,VJ=2301;var _W=0,Y1=1,w9=2;var CW=0,k5=1,p7="",$6="srgb",Z6="srgb-linear",PW="linear",$8="srgb";var V5=512,D5=513,B5=514,IW=515,z5=516,w5=517,AW=518,TW=519;var SW="300 es",jW=2000;function CH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function PH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function N9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function _5(){let J=N9("canvas");return J.style.display="block",J}var u$={},F9=null;function W1(...J){let Q="THREE."+J.shift();if(F9)F9("log",Q,...J);else console.log(Q,...J)}function C5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let W=J[1];if(W&&W.isStackTrace)J[0]+=" "+W.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function w0(...J){J=C5(J);let Q="THREE."+J.shift();if(F9)F9("warn",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.warn(W.getError(Q));else console.warn(Q,...J)}}function j0(...J){J=C5(J);let Q="THREE."+J.shift();if(F9)F9("error",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.error(W.getError(Q));else console.error(Q,...J)}}function j7(...J){let Q=J.join(" ");if(Q in u$)return;u$[Q]=!0,w0(...J)}function P5(J,Q,W){return new Promise(function($,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,W);break;default:$()}}setTimeout(K,W)})}var I5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class I6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let W=this._listeners;if(W[J]===void 0)W[J]=[];if(W[J].indexOf(Q)===-1)W[J].push(Q)}hasEventListener(J,Q){let W=this._listeners;if(W===void 0)return!1;return W[J]!==void 0&&W[J].indexOf(Q)!==-1}removeEventListener(J,Q){let W=this._listeners;if(W===void 0)return;let $=W[J];if($!==void 0){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let W=Q[J.type];if(W!==void 0){J.target=this;let $=W.slice(0);for(let Z=0,K=$.length;Z<K;Z++)$[Z].call(this,J);J.target=null}}}var y8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c$=1234567,J1=Math.PI/180,v7=180/Math.PI;function A6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,W=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(y8[J&255]+y8[J>>8&255]+y8[J>>16&255]+y8[J>>24&255]+"-"+y8[Q&255]+y8[Q>>8&255]+"-"+y8[Q>>16&15|64]+y8[Q>>24&255]+"-"+y8[W&63|128]+y8[W>>8&255]+"-"+y8[W>>16&255]+y8[W>>24&255]+y8[$&255]+y8[$>>8&255]+y8[$>>16&255]+y8[$>>24&255]).toLowerCase()}function d0(J,Q,W){return Math.max(Q,Math.min(W,J))}function vW(J,Q){return(J%Q+Q)%Q}function IH(J,Q,W,$,Z){return $+(J-Q)*(Z-$)/(W-Q)}function AH(J,Q,W){if(J!==Q)return(W-J)/(Q-J);else return 0}function Q1(J,Q,W){return(1-W)*J+W*Q}function TH(J,Q,W,$){return Q1(J,Q,1-Math.exp(-W*$))}function SH(J,Q=1){return Q-Math.abs(vW(J,Q*2)-Q)}function jH(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*(3-2*J)}function vH(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*J*(J*(J*6-15)+10)}function yH(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function hH(J,Q){return J+Math.random()*(Q-J)}function fH(J){return J*(0.5-Math.random())}function bH(J){if(J!==void 0)c$=J;let Q=c$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function xH(J){return J*J1}function gH(J){return J*v7}function pH(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function lH(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function yW(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function mH(J,Q,W,$,Z){let{cos:K,sin:H}=Math,Y=K(W/2),X=H(W/2),U=K((Q+$)/2),G=H((Q+$)/2),E=K((Q-$)/2),q=H((Q-$)/2),N=K(($-Q)/2),O=H(($-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*E,X*q,Y*U);break;case"YZY":J.set(X*q,Y*G,X*E,Y*U);break;case"ZXZ":J.set(X*E,X*q,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*O,X*N,Y*U);break;case"YXY":J.set(X*N,Y*G,X*O,Y*U);break;case"ZYZ":J.set(X*O,X*N,Y*G,Y*U);break;default:w0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function DJ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hW(J,Q){if(Q.constructor===Float32Array)return J;let W=DJ(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/W,-1)}function fW(J,Q){if(Q.constructor===Float32Array)return J;let W=DJ(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*W)}var T6={DEG2RAD:J1,RAD2DEG:v7,generateUUID:A6,clamp:d0,euclideanModulo:vW,mapLinear:IH,inverseLerp:AH,lerp:Q1,damp:TH,pingpong:SH,smoothstep:jH,smootherstep:vH,randInt:yH,randFloat:hH,randFloatSpread:fH,seededRandom:bH,degToRad:xH,radToDeg:gH,isPowerOfTwo:pH,ceilPowerOfTwo:lH,floorPowerOfTwo:yW,setQuaternionFromProperEuler:mH,normalize:fW,denormalize:hW};class S0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,W=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*W+$[6],this.y=$[1]*Q+$[4]*W+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(d0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(d0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y;return Q*Q+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*W-K*$+J.x,this.y=Z*$+K*W+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class X8{constructor(J=0,Q=0,W=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=W,this._w=$}static slerpFlat(J,Q,W,$,Z,K,H){let Y=W[$+0],X=W[$+1],U=W[$+2],G=W[$+3],E=Z[K+0],q=Z[K+1],N=Z[K+2],O=Z[K+3];if(G!==O||Y!==E||X!==q||U!==N){let V=Y*E+X*q+U*N+G*O;if(V<0)E=-E,q=-q,N=-N,O=-O,V=-V;let F=1-H;if(V<0.9995){let R=Math.acos(V),z=Math.sin(R);F=Math.sin(F*R)/z,H=Math.sin(H*R)/z,Y=Y*F+E*H,X=X*F+q*H,U=U*F+N*H,G=G*F+O*H}else{Y=Y*F+E*H,X=X*F+q*H,U=U*F+N*H,G=G*F+O*H;let R=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=R,X*=R,U*=R,G*=R}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,W,$,Z,K){let H=W[$],Y=W[$+1],X=W[$+2],U=W[$+3],G=Z[K],E=Z[K+1],q=Z[K+2],N=Z[K+3];return J[Q]=H*N+U*G+Y*q-X*E,J[Q+1]=Y*N+U*E+X*G-H*q,J[Q+2]=X*N+U*q+H*E-Y*G,J[Q+3]=U*N-H*G-Y*E-X*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,W,$){return this._x=J,this._y=Q,this._z=W,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:W,_y:$,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H(W/2),U=H($/2),G=H(Z/2),E=Y(W/2),q=Y($/2),N=Y(Z/2);switch(K){case"XYZ":this._x=E*U*G+X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G-E*q*N;break;case"YXZ":this._x=E*U*G+X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G+E*q*N;break;case"ZXY":this._x=E*U*G-X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G-E*q*N;break;case"ZYX":this._x=E*U*G-X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G+E*q*N;break;case"YZX":this._x=E*U*G+X*q*N,this._y=X*q*G+E*U*N,this._z=X*U*N-E*q*G,this._w=X*U*G-E*q*N;break;case"XZY":this._x=E*U*G-X*q*N,this._y=X*q*G-E*U*N,this._z=X*U*N+E*q*G,this._w=X*U*G+E*q*N;break;default:w0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let W=Q/2,$=Math.sin(W);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(W),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,W=Q[0],$=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],E=W+H+G;if(E>0){let q=0.5/Math.sqrt(E+1);this._w=0.25/q,this._x=(U-Y)*q,this._y=(Z-X)*q,this._z=(K-$)*q}else if(W>H&&W>G){let q=2*Math.sqrt(1+W-H-G);this._w=(U-Y)/q,this._x=0.25*q,this._y=($+K)/q,this._z=(Z+X)/q}else if(H>G){let q=2*Math.sqrt(1+H-W-G);this._w=(Z-X)/q,this._x=($+K)/q,this._y=0.25*q,this._z=(Y+U)/q}else{let q=2*Math.sqrt(1+G-W-H);this._w=(K-$)/q,this._x=(Z+X)/q,this._y=(Y+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let W=J.dot(Q)+1;if(W<0.00000001)if(W=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=W;else this._x=0,this._y=-J.z,this._z=J.y,this._w=W;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=W;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(d0(this.dot(J),-1,1)))}rotateTowards(J,Q){let W=this.angleTo(J);if(W===0)return this;let $=Math.min(1,Q/W);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=W*U+K*H+$*X-Z*Y,this._y=$*U+K*Y+Z*H-W*X,this._z=Z*U+K*X+W*Y-$*H,this._w=K*U-W*H-$*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)W=-W,$=-$,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,W){return this.copy(J).slerp(Q,W)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),W=Math.random(),$=Math.sqrt(1-W),Z=Math.sqrt(W);return this.set($*Math.sin(J),$*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,W=0){this.x=J,this.y=Q,this.z=W}set(J,Q,W){if(W===void 0)W=this.z;return this.x=J,this.y=Q,this.z=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(n$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(n$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*W+Z[6]*$,this.y=Z[1]*Q+Z[4]*W+Z[7]*$,this.z=Z[2]*Q+Z[5]*W+Z[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*W+Z[11]*$+Z[15]);return this.x=(Z[0]*Q+Z[4]*W+Z[8]*$+Z[12])*K,this.y=(Z[1]*Q+Z[5]*W+Z[9]*$+Z[13])*K,this.z=(Z[2]*Q+Z[6]*W+Z[10]*$+Z[14])*K,this}applyQuaternion(J){let Q=this.x,W=this.y,$=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*$-H*W),U=2*(H*Q-Z*$),G=2*(Z*W-K*Q);return this.x=Q+Y*X+K*G-H*U,this.y=W+Y*U+H*X-Z*G,this.z=$+Y*G+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*W+Z[8]*$,this.y=Z[1]*Q+Z[5]*W+Z[9]*$,this.z=Z[2]*Q+Z[6]*W+Z[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this.z=d0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this.z=d0(this.z,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(d0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:W,y:$,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=$*Y-Z*H,this.y=Z*K-W*Y,this.z=W*H-$*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let W=J.dot(this)/Q;return this.copy(J).multiplyScalar(W)}projectOnPlane(J){return KQ.copy(this).projectOnVector(J),this.sub(KQ)}reflect(J){return this.sub(KQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(d0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y,$=this.z-J.z;return Q*Q+W*W+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,W){let $=Math.sin(Q)*J;return this.x=$*Math.sin(W),this.y=Math.cos(Q)*J,this.z=$*Math.cos(W),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,W){return this.x=J*Math.sin(Q),this.y=W,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),W=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=W,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,W=Math.sqrt(1-Q*Q);return this.x=W*Math.cos(J),this.y=Q,this.z=W*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var KQ=new v,n$=new X8;class y0{static{this.prototype.isMatrix3=!0}constructor(J,Q,W,$,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X)}set(J,Q,W,$,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=W,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],this}extractBasis(J,Q,W){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),W.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[3],Y=W[6],X=W[1],U=W[4],G=W[7],E=W[2],q=W[5],N=W[8],O=$[0],V=$[3],F=$[6],R=$[1],z=$[4],w=$[7],D=$[2],C=$[5],P=$[8];return Z[0]=K*O+H*R+Y*D,Z[3]=K*V+H*z+Y*C,Z[6]=K*F+H*w+Y*P,Z[1]=X*O+U*R+G*D,Z[4]=X*V+U*z+G*C,Z[7]=X*F+U*w+G*P,Z[2]=E*O+q*R+N*D,Z[5]=E*V+q*z+N*C,Z[8]=E*F+q*w+N*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-W*Z*U+W*H*Y+$*Z*X-$*K*Y}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*K-H*X,E=H*Y-U*Z,q=X*Z-K*Y,N=Q*G+W*E+$*q;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/N;return J[0]=G*O,J[1]=($*X-U*W)*O,J[2]=(H*W-$*K)*O,J[3]=E*O,J[4]=(U*Q-$*Y)*O,J[5]=($*Z-H*Q)*O,J[6]=q*O,J[7]=(W*Y-X*Q)*O,J[8]=(K*Q-W*Z)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,W,$,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set(W*Y,W*X,-W*(Y*K+X*H)+K+J,-$*X,$*Y,-$*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return j7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(HQ.makeScale(J,Q)),this}rotate(J){return j7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(HQ.makeRotation(-J)),this}translate(J,Q){return j7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(HQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,W,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<9;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<9;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var HQ=new y0,s$=new y0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),i$=new y0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function dH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=n6(Z.r),Z.g=n6(Z.g),Z.b=n6(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=q9(Z.r),Z.g=q9(Z.g),Z.b=q9(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],W=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:s$,fromXYZ:i$,luminanceCoefficients:W,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:s$,fromXYZ:i$,luminanceCoefficients:W,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var p0=dH();function n6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function q9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var i7;class bW{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let W;if(J instanceof HTMLCanvasElement)W=J;else{if(i7===void 0)i7=N9("canvas");i7.width=J.width,i7.height=J.height;let $=i7.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);W=i7}return W.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=N9("canvas");Q.width=J.width,Q.height=J.height;let W=Q.getContext("2d");W.drawImage(J,0,0,J.width,J.height);let $=W.getImageData(0,0,J.width,J.height),Z=$.data;for(let K=0;K<Z.length;K++)Z[K]=n6(Z[K]/255)*255;return W.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let W=0;W<Q.length;W++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[W]=Math.floor(n6(Q[W]/255)*255);else Q[W]=n6(Q[W]);return{data:Q,width:J.width,height:J.height}}else return w0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var uH=0;class X1{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uH++}),this.uuid=A6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let W={uuid:this.uuid,url:""},$=this.data;if($!==null){let Z;if(Array.isArray($)){Z=[];for(let K=0,H=$.length;K<H;K++)if($[K].isDataTexture)Z.push(YQ($[K].image));else Z.push(YQ($[K]))}else Z=YQ($);W.url=Z}if(!Q)J.images[this.uuid]=W;return W}}function YQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return bW.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return w0("Texture: Unable to serialize Texture."),{}}var cH=0,XQ=new v;class G8 extends I6{constructor(J=G8.DEFAULT_IMAGE,Q=G8.DEFAULT_MAPPING,W=1001,$=1001,Z=1006,K=1008,H=1023,Y=1009,X=G8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:cH++}),this.uuid=A6(),this.name="",this.source=new X1(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=W,this.wrapT=$,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new S0(0,0),this.repeat=new S0(1,1),this.center=new S0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new y0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(XQ).x}get height(){return this.source.getSize(XQ).y}get depth(){return this.source.getSize(XQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let W=J[Q];if(W===void 0){w0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){w0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&W&&($.isVector2&&W.isVector2))$.copy(W);else if($&&W&&($.isVector3&&W.isVector3))$.copy(W);else if($&&W&&($.isMatrix3&&W.isMatrix3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let W={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)W.userData=this.userData;if(!Q)J.textures[this.uuid]=W;return W}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}G8.DEFAULT_IMAGE=null;G8.DEFAULT_MAPPING=300;G8.DEFAULT_ANISOTROPY=1;class J8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,W=0,$=1){this.x=J,this.y=Q,this.z=W,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,W,$){return this.x=J,this.y=Q,this.z=W,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*W+K[8]*$+K[12]*Z,this.y=K[1]*Q+K[5]*W+K[9]*$+K[13]*Z,this.z=K[2]*Q+K[6]*W+K[10]*$+K[14]*Z,this.w=K[3]*Q+K[7]*W+K[11]*$+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,W,$,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],E=Y[1],q=Y[5],N=Y[9],O=Y[2],V=Y[6],F=Y[10];if(Math.abs(U-E)<0.01&&Math.abs(G-O)<0.01&&Math.abs(N-V)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+O)<0.1&&Math.abs(N+V)<0.1&&Math.abs(X+q+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(X+1)/2,w=(q+1)/2,D=(F+1)/2,C=(U+E)/4,P=(G+O)/4,M=(N+V)/4;if(z>w&&z>D)if(z<0.01)W=0,$=0.707106781,Z=0.707106781;else W=Math.sqrt(z),$=C/W,Z=P/W;else if(w>D)if(w<0.01)W=0.707106781,$=0,Z=0.707106781;else $=Math.sqrt(w),W=C/$,Z=M/$;else if(D<0.01)W=0.707106781,$=0.707106781,Z=0;else Z=Math.sqrt(D),W=P/Z,$=M/Z;return this.set(W,$,Z,Q),this}let R=Math.sqrt((V-N)*(V-N)+(G-O)*(G-O)+(E-U)*(E-U));if(Math.abs(R)<0.001)R=1;return this.x=(V-N)/R,this.y=(G-O)/R,this.z=(E-U)/R,this.w=Math.acos((X+q+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=d0(this.x,J.x,Q.x),this.y=d0(this.y,J.y,Q.y),this.z=d0(this.z,J.z,Q.z),this.w=d0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=d0(this.x,J,Q),this.y=d0(this.y,J,Q),this.z=d0(this.z,J,Q),this.w=d0(this.w,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(d0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this.w=J.w+(Q.w-J.w)*W,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xW extends I6{constructor(J=1,Q=1,W={}){super();W=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},W),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=W.depth,this.scissor=new J8(0,0,J,Q),this.scissorTest=!1,this.viewport=new J8(0,0,J,Q),this.textures=[];let $=W.count;for(let Z=0;Z<$;Z++)this.textures[Z]=new G8({width:J,height:Q,depth:W.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions(W),this.depthBuffer=W.depthBuffer,this.stencilBuffer=W.stencilBuffer,this.resolveColorBuffer=W.resolveColorBuffer,this.resolveDepthBuffer=W.resolveDepthBuffer,this.resolveStencilBuffer=W.resolveStencilBuffer,this.storeMultisampledColorBuffer=W.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=W.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=W.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=W.depthTexture,this.samples=W.samples,this.multiview=W.multiview,this.useArrayDepthTexture=W.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let W=0;W<this.textures.length;W++)this.textures[W].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,W=1){if(this.width!==J||this.height!==Q||this.depth!==W){this.width=J,this.height=Q,this.depth=W;for(let $=0,Z=this.textures.length;$<Z;$++)if(this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=W,this.textures[$].isData3DTexture!==!0)this.textures[$].isArrayTexture=this.textures[$].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,W=J.textures.length;Q<W;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new X1($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class U6 extends xW{constructor(J=1,Q=1,W={}){super(J,Q,W);this.isWebGLRenderTarget=!0}}class BJ extends G8{constructor(J=null,Q=1,W=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class gW extends G8{constructor(J=null,Q=1,W=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class v0{static{this.prototype.isMatrix4=!0}constructor(J,Q,W,$,Z,K,H,Y,X,U,G,E,q,N,O,V){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X,U,G,E,q,N,O,V)}set(J,Q,W,$,Z,K,H,Y,X,U,G,E,q,N,O,V){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=W,F[12]=$,F[1]=Z,F[5]=K,F[9]=H,F[13]=Y,F[2]=X,F[6]=U,F[10]=G,F[14]=E,F[3]=q,F[7]=N,F[11]=O,F[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new v0().fromArray(this.elements)}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],Q[9]=W[9],Q[10]=W[10],Q[11]=W[11],Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],Q[15]=W[15],this}copyPosition(J){let Q=this.elements,W=J.elements;return Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,W){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),W.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),W.setFromMatrixColumn(this,2),this}makeBasis(J,Q,W){return this.set(J.x,Q.x,W.x,0,J.y,Q.y,W.y,0,J.z,Q.z,W.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,W=J.elements,$=1/o7.setFromMatrixColumn(J,0).length(),Z=1/o7.setFromMatrixColumn(J,1).length(),K=1/o7.setFromMatrixColumn(J,2).length();return Q[0]=W[0]*$,Q[1]=W[1]*$,Q[2]=W[2]*$,Q[3]=0,Q[4]=W[4]*Z,Q[5]=W[5]*Z,Q[6]=W[6]*Z,Q[7]=0,Q[8]=W[8]*K,Q[9]=W[9]*K,Q[10]=W[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z,K=Math.cos(W),H=Math.sin(W),Y=Math.cos($),X=Math.sin($),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let E=K*U,q=K*G,N=H*U,O=H*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=q+N*X,Q[5]=E-O*X,Q[9]=-H*Y,Q[2]=O-E*X,Q[6]=N+q*X,Q[10]=K*Y}else if(J.order==="YXZ"){let E=Y*U,q=Y*G,N=X*U,O=X*G;Q[0]=E+O*H,Q[4]=N*H-q,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=q*H-N,Q[6]=O+E*H,Q[10]=K*Y}else if(J.order==="ZXY"){let E=Y*U,q=Y*G,N=X*U,O=X*G;Q[0]=E-O*H,Q[4]=-K*G,Q[8]=N+q*H,Q[1]=q+N*H,Q[5]=K*U,Q[9]=O-E*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let E=K*U,q=K*G,N=H*U,O=H*G;Q[0]=Y*U,Q[4]=N*X-q,Q[8]=E*X+O,Q[1]=Y*G,Q[5]=O*X+E,Q[9]=q*X-N,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let E=K*Y,q=K*X,N=H*Y,O=H*X;Q[0]=Y*U,Q[4]=O-E*G,Q[8]=N*G+q,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=q*G+N,Q[10]=E-O*G}else if(J.order==="XZY"){let E=K*Y,q=K*X,N=H*Y,O=H*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=E*G+O,Q[5]=K*U,Q[9]=q*G-N,Q[2]=N*G-q,Q[6]=H*U,Q[10]=O*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(nH,J,sH)}lookAt(J,Q,W){let $=this.elements;if(J6.subVectors(J,Q),J6.lengthSq()===0)J6.z=1;if(J6.normalize(),J7.crossVectors(W,J6),J7.lengthSq()===0){if(Math.abs(W.z)===1)J6.x+=0.0001;else J6.z+=0.0001;J6.normalize(),J7.crossVectors(W,J6)}return J7.normalize(),h1.crossVectors(J6,J7),$[0]=J7.x,$[4]=h1.x,$[8]=J6.x,$[1]=J7.y,$[5]=h1.y,$[9]=J6.y,$[2]=J7.z,$[6]=h1.z,$[10]=J6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[4],Y=W[8],X=W[12],U=W[1],G=W[5],E=W[9],q=W[13],N=W[2],O=W[6],V=W[10],F=W[14],R=W[3],z=W[7],w=W[11],D=W[15],C=$[0],P=$[4],M=$[8],B=$[12],j=$[1],p=$[5],S=$[9],g=$[13],o=$[2],I=$[6],c=$[10],a=$[14],x=$[3],K0=$[7],u=$[11],t=$[15];return Z[0]=K*C+H*j+Y*o+X*x,Z[4]=K*P+H*p+Y*I+X*K0,Z[8]=K*M+H*S+Y*c+X*u,Z[12]=K*B+H*g+Y*a+X*t,Z[1]=U*C+G*j+E*o+q*x,Z[5]=U*P+G*p+E*I+q*K0,Z[9]=U*M+G*S+E*c+q*u,Z[13]=U*B+G*g+E*a+q*t,Z[2]=N*C+O*j+V*o+F*x,Z[6]=N*P+O*p+V*I+F*K0,Z[10]=N*M+O*S+V*c+F*u,Z[14]=N*B+O*g+V*a+F*t,Z[3]=R*C+z*j+w*o+D*x,Z[7]=R*P+z*p+w*I+D*K0,Z[11]=R*M+z*S+w*c+D*u,Z[15]=R*B+z*g+w*a+D*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],E=J[10],q=J[14],N=J[3],O=J[7],V=J[11],F=J[15],R=Y*q-X*E,z=H*q-X*G,w=H*E-Y*G,D=K*q-X*U,C=K*E-Y*U,P=K*G-H*U;return Q*(O*R-V*z+F*w)-W*(N*R-V*D+F*C)+$*(N*z-O*D+F*P)-Z*(N*w-O*C+V*P)}determinantAffine(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-W*(Z*U-H*Y)+$*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,W){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=W;return this}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],E=J[10],q=J[11],N=J[12],O=J[13],V=J[14],F=J[15],R=Q*H-W*K,z=Q*Y-$*K,w=Q*X-Z*K,D=W*Y-$*H,C=W*X-Z*H,P=$*X-Z*Y,M=U*O-G*N,B=U*V-E*N,j=U*F-q*N,p=G*V-E*O,S=G*F-q*O,g=E*F-q*V,o=R*g-z*S+w*p+D*j-C*B+P*M;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/o;return J[0]=(H*g-Y*S+X*p)*I,J[1]=($*S-W*g-Z*p)*I,J[2]=(O*P-V*C+F*D)*I,J[3]=(E*C-G*P-q*D)*I,J[4]=(Y*j-K*g-X*B)*I,J[5]=(Q*g-$*j+Z*B)*I,J[6]=(V*w-N*P-F*z)*I,J[7]=(U*P-E*w+q*z)*I,J[8]=(K*S-H*j+X*M)*I,J[9]=(W*j-Q*S-Z*M)*I,J[10]=(N*C-O*w+F*R)*I,J[11]=(G*w-U*C-q*R)*I,J[12]=(H*B-K*p-Y*M)*I,J[13]=(Q*p-W*B+$*M)*I,J[14]=(O*z-N*D-V*R)*I,J[15]=(U*D-G*z+E*R)*I,this}scale(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z;return Q[0]*=W,Q[4]*=$,Q[8]*=Z,Q[1]*=W,Q[5]*=$,Q[9]*=Z,Q[2]*=W,Q[6]*=$,Q[10]*=Z,Q[3]*=W,Q[7]*=$,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],W=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,W,$))}makeTranslation(J,Q,W){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,W,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(1,0,0,0,0,Q,-W,0,0,W,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,0,W,0,0,1,0,0,-W,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,0,W,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=1-W,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+W,X*H-$*Y,X*Y+$*H,0,X*H+$*Y,U*H+W,U*Y-$*K,0,X*Y-$*H,U*Y+$*K,Z*Y*Y+W,0,0,0,0,1),this}makeScale(J,Q,W){return this.set(J,0,0,0,0,Q,0,0,0,0,W,0,0,0,0,1),this}makeShear(J,Q,W,$,Z,K){return this.set(1,W,Z,0,J,1,K,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,W){let $=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,G=H+H,E=Z*X,q=Z*U,N=Z*G,O=K*U,V=K*G,F=H*G,R=Y*X,z=Y*U,w=Y*G,D=W.x,C=W.y,P=W.z;return $[0]=(1-(O+F))*D,$[1]=(q+w)*D,$[2]=(N-z)*D,$[3]=0,$[4]=(q-w)*C,$[5]=(1-(E+F))*C,$[6]=(V+R)*C,$[7]=0,$[8]=(N+z)*P,$[9]=(V-R)*P,$[10]=(1-(E+O))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,W){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let Z=this.determinantAffine();if(Z===0)return W.set(1,1,1),Q.identity(),this;let K=o7.set($[0],$[1],$[2]).length(),H=o7.set($[4],$[5],$[6]).length(),Y=o7.set($[8],$[9],$[10]).length();if(Z<0)K=-K;M6.copy(this);let X=1/K,U=1/H,G=1/Y;return M6.elements[0]*=X,M6.elements[1]*=X,M6.elements[2]*=X,M6.elements[4]*=U,M6.elements[5]*=U,M6.elements[6]*=U,M6.elements[8]*=G,M6.elements[9]*=G,M6.elements[10]*=G,Q.setFromRotationMatrix(M6),W.x=K,W.y=H,W.z=Y,this}makePerspective(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/(W-$),E=(Q+J)/(Q-J),q=(W+$)/(W-$),N,O;if(Y)N=Z/(K-Z),O=K*Z/(K-Z);else if(H===2000)N=-(K+Z)/(K-Z),O=-2*K*Z/(K-Z);else if(H===2001)N=-K/(K-Z),O=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=q,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=O,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/(W-$),E=-(Q+J)/(Q-J),q=-(W+$)/(W-$),N,O;if(Y)N=1/(K-Z),O=K/(K-Z);else if(H===2000)N=-2/(K-Z),O=-(K+Z)/(K-Z);else if(H===2001)N=-1/(K-Z),O=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=q,X[2]=0,X[6]=0,X[10]=N,X[14]=O,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<16;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<16;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J[Q+9]=W[9],J[Q+10]=W[10],J[Q+11]=W[11],J[Q+12]=W[12],J[Q+13]=W[13],J[Q+14]=W[14],J[Q+15]=W[15],J}}var o7=new v,M6=new v0,nH=new v(0,0,0),sH=new v(1,1,1),J7=new v,h1=new v,J6=new v,o$=new v0,a$=new X8;class X6{constructor(J=0,Q=0,W=0,$=X6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=W,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,W,$=this._order){return this._x=J,this._y=Q,this._z=W,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,W=!0){let $=J.elements,Z=$[0],K=$[4],H=$[8],Y=$[1],X=$[5],U=$[9],G=$[2],E=$[6],q=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(d0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-d0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,q),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(d0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,q),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-d0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,q),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(d0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,q);break;case"XZY":if(this._z=Math.asin(-d0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,q),this._y=0;break;default:w0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,W===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,W){return o$.makeRotationFromQuaternion(J),this.setFromRotationMatrix(o$,Q,W)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return a$.setFromEuler(this),this.setFromQuaternion(a$,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X6.DEFAULT_ORDER="XYZ";class zJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var iH=0,r$=new v,a7=new X8,p6=new v0,f1=new v,m9=new v,oH=new v,aH=new X8,t$=new v(1,0,0),e$=new v(0,1,0),JZ=new v(0,0,1),QZ={type:"added"},rH={type:"removed"},r7={type:"childadded",child:null},UQ={type:"childremoved",child:null};class W8 extends I6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:iH++}),this.uuid=A6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=W8.DEFAULT_UP.clone();let J=new v,Q=new X6,W=new X8,$=new v(1,1,1);function Z(){W.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(W,void 0,!1)}Q._onChange(Z),W._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:W},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new v0},normalMatrix:{value:new y0}}),this.matrix=new v0,this.matrixWorld=new v0,this.matrixAutoUpdate=W8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=W8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return a7.setFromAxisAngle(J,Q),this.quaternion.multiply(a7),this}rotateOnWorldAxis(J,Q){return a7.setFromAxisAngle(J,Q),this.quaternion.premultiply(a7),this}rotateX(J){return this.rotateOnAxis(t$,J)}rotateY(J){return this.rotateOnAxis(e$,J)}rotateZ(J){return this.rotateOnAxis(JZ,J)}translateOnAxis(J,Q){return r$.copy(J).applyQuaternion(this.quaternion),this.position.add(r$.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(t$,J)}translateY(J){return this.translateOnAxis(e$,J)}translateZ(J){return this.translateOnAxis(JZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(p6.copy(this.matrixWorld).invert())}lookAt(J,Q,W){if(J.isVector3)f1.copy(J);else f1.set(J,Q,W);let $=this.parent;if(this.updateWorldMatrix(!0,!1),m9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)p6.lookAt(m9,f1,this.up);else p6.lookAt(f1,m9,this.up);if(this.quaternion.setFromRotationMatrix(p6),$)p6.extractRotation($.matrixWorld),a7.setFromRotationMatrix(p6),this.quaternion.premultiply(a7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return j0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(QZ),r7.child=J,this.dispatchEvent(r7),r7.child=null;else j0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let W=0;W<arguments.length;W++)this.remove(arguments[W]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(rH),UQ.child=J,this.dispatchEvent(UQ),UQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),p6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),p6.multiply(J.parent.matrixWorld);return J.applyMatrix4(p6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(QZ),r7.child=J,this.dispatchEvent(r7),r7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let W=0,$=this.children.length;W<$;W++){let K=this.children[W].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,W=[]){if(this[J]===Q)W.push(this);let $=this.children;for(let Z=0,K=$.length;Z<K;Z++)$[Z].getObjectsByProperty(J,Q,W);return W}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(m9,J,oH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(m9,aH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:W,z:$}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*W-Z[8]*$,Z[13]+=W-Z[1]*Q-Z[5]*W-Z[9]*$,Z[14]+=$-Z[2]*Q-Z[6]*W-Z[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].updateMatrixWorld(J)}updateWorldMatrix(J,Q,W=!1){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||W){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,W=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,W)}}toJSON(J){let Q=J===void 0||typeof J==="string",W={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},W.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((H)=>({...H})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));$.material=H}else $.material=Z(J.materials,this.material);if(this.children.length>0){$.children=[];for(let H=0;H<this.children.length;H++)$.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];$.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),E=K(J.skeletons),q=K(J.animations),N=K(J.nodes);if(H.length>0)W.geometries=H;if(Y.length>0)W.materials=Y;if(X.length>0)W.textures=X;if(U.length>0)W.images=U;if(G.length>0)W.shapes=G;if(E.length>0)W.skeletons=E;if(q.length>0)W.animations=q;if(N.length>0)W.nodes=N}return W.object=$,W;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let W=0;W<J.children.length;W++){let $=J.children[W];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}W8.DEFAULT_UP=new v(0,1,0);W8.DEFAULT_MATRIX_AUTO_UPDATE=!0;W8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class m8 extends W8{constructor(){super();this.isGroup=!0,this.type="Group"}}var tH={type:"move"};class U1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new m8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new m8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new m8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let W of J.hand.values())this._getHandJoint(Q,W)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,W){let $=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let O of J.hand.values()){let V=Q.getJointPose(O,W),F=this._getHandJoint(X,O);if(V!==null)F.matrix.fromArray(V.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=V.radius;F.visible=V!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),q=0.02,N=0.005;if(X.inputState.pinching&&E>q+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=q-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,W),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if($=Q.getPose(J.targetRaySpace,W),$===null&&Z!==null)$=Z;if($!==null){if(H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,$.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy($.linearVelocity);else H.hasLinearVelocity=!1;if($.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy($.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(tH)}}}if(H!==null)H.visible=$!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let W=new m8;W.matrixAutoUpdate=!1,W.visible=!1,J.joints[Q.jointName]=W,J.add(W)}return J.joints[Q.jointName]}}var A5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Q7={h:0,s:0,l:0},b1={h:0,s:0,l:0};function GQ(J,Q,W){if(W<0)W+=1;if(W>1)W-=1;if(W<0.16666666666666666)return J+(Q-J)*6*W;if(W<0.5)return Q;if(W<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-W);return J}class P0{constructor(J,Q,W){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,W)}set(J,Q,W){if(Q===void 0&&W===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,W);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,p0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,W,$=p0.workingColorSpace){return this.r=J,this.g=Q,this.b=W,p0.colorSpaceToWorking(this,$),this}setHSL(J,Q,W,$=p0.workingColorSpace){if(J=vW(J,1),Q=d0(Q,0,1),W=d0(W,0,1),Q===0)this.r=this.g=this.b=W;else{let Z=W<=0.5?W*(1+Q):W+Q-W*Q,K=2*W-Z;this.r=GQ(K,Z,J+0.3333333333333333),this.g=GQ(K,Z,J),this.b=GQ(K,Z,J-0.3333333333333333)}return p0.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function W(Z){if(Z===void 0)return;if(parseFloat(Z)<1)w0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=$[1],H=$[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:w0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=$[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else w0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let W=A5[J.toLowerCase()];if(W!==void 0)this.setHex(W,Q);else w0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=n6(J.r),this.g=n6(J.g),this.b=n6(J.b),this}copyLinearToSRGB(J){return this.r=q9(J.r),this.g=q9(J.g),this.b=q9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return p0.workingToColorSpace(h8.copy(this),J),Math.round(d0(h8.r*255,0,255))*65536+Math.round(d0(h8.g*255,0,255))*256+Math.round(d0(h8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=p0.workingColorSpace){p0.workingToColorSpace(h8.copy(this),Q);let{r:W,g:$,b:Z}=h8,K=Math.max(W,$,Z),H=Math.min(W,$,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let G=K-H;switch(X=U<=0.5?G/(K+H):G/(2-K-H),K){case W:Y=($-Z)/G+($<Z?6:0);break;case $:Y=(Z-W)/G+2;break;case Z:Y=(W-$)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=p0.workingColorSpace){return p0.workingToColorSpace(h8.copy(this),Q),J.r=h8.r,J.g=h8.g,J.b=h8.b,J}getStyle(J="srgb"){p0.workingToColorSpace(h8.copy(this),J);let{r:Q,g:W,b:$}=h8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${W.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(W*255)},${Math.round($*255)})`}offsetHSL(J,Q,W){return this.getHSL(Q7),this.setHSL(Q7.h+J,Q7.s+Q,Q7.l+W)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,W){return this.r=J.r+(Q.r-J.r)*W,this.g=J.g+(Q.g-J.g)*W,this.b=J.b+(Q.b-J.b)*W,this}lerpHSL(J,Q){this.getHSL(Q7),J.getHSL(b1);let W=Q1(Q7.h,b1.h,Q),$=Q1(Q7.s,b1.s,Q),Z=Q1(Q7.l,b1.l,Q);return this.setHSL(W,$,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,W=this.g,$=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*W+Z[6]*$,this.g=Z[1]*Q+Z[4]*W+Z[7]*$,this.b=Z[2]*Q+Z[5]*W+Z[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var h8=new P0;P0.NAMES=A5;class wJ extends W8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X6,this.environmentIntensity=1,this.environmentRotation=new X6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var L6=new v,l6=new v,EQ=new v,m6=new v,t7=new v,e7=new v,WZ=new v,qQ=new v,NQ=new v,FQ=new v,OQ=new J8,RQ=new J8,MQ=new J8;class W6{constructor(J=new v,Q=new v,W=new v){this.a=J,this.b=Q,this.c=W}static getNormal(J,Q,W,$){$.subVectors(W,Q),L6.subVectors(J,Q),$.cross(L6);let Z=$.lengthSq();if(Z>0)return $.multiplyScalar(1/Math.sqrt(Z));return $.set(0,0,0)}static getBarycoord(J,Q,W,$,Z){L6.subVectors($,Q),l6.subVectors(W,Q),EQ.subVectors(J,Q);let K=L6.dot(L6),H=L6.dot(l6),Y=L6.dot(EQ),X=l6.dot(l6),U=l6.dot(EQ),G=K*X-H*H;if(G===0)return Z.set(0,0,0),null;let E=1/G,q=(X*Y-H*U)*E,N=(K*U-H*Y)*E;return Z.set(1-q-N,N,q)}static containsPoint(J,Q,W,$){if(this.getBarycoord(J,Q,W,$,m6)===null)return!1;return m6.x>=0&&m6.y>=0&&m6.x+m6.y<=1}static getInterpolation(J,Q,W,$,Z,K,H,Y){if(this.getBarycoord(J,Q,W,$,m6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,m6.x),Y.addScaledVector(K,m6.y),Y.addScaledVector(H,m6.z),Y}static getInterpolatedAttribute(J,Q,W,$,Z,K){return OQ.setScalar(0),RQ.setScalar(0),MQ.setScalar(0),OQ.fromBufferAttribute(J,Q),RQ.fromBufferAttribute(J,W),MQ.fromBufferAttribute(J,$),K.setScalar(0),K.addScaledVector(OQ,Z.x),K.addScaledVector(RQ,Z.y),K.addScaledVector(MQ,Z.z),K}static isFrontFacing(J,Q,W,$){return L6.subVectors(W,Q),l6.subVectors(J,Q),L6.cross(l6).dot($)<0}set(J,Q,W){return this.a.copy(J),this.b.copy(Q),this.c.copy(W),this}setFromPointsAndIndices(J,Q,W,$){return this.a.copy(J[Q]),this.b.copy(J[W]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,W,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,W),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return L6.subVectors(this.c,this.b),l6.subVectors(this.a,this.b),L6.cross(l6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return W6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return W6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,W,$,Z){return W6.getInterpolation(J,this.a,this.b,this.c,Q,W,$,Z)}containsPoint(J){return W6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return W6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let W=this.a,$=this.b,Z=this.c,K,H;t7.subVectors($,W),e7.subVectors(Z,W),qQ.subVectors(J,W);let Y=t7.dot(qQ),X=e7.dot(qQ);if(Y<=0&&X<=0)return Q.copy(W);NQ.subVectors(J,$);let U=t7.dot(NQ),G=e7.dot(NQ);if(U>=0&&G<=U)return Q.copy($);let E=Y*G-U*X;if(E<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy(W).addScaledVector(t7,K);FQ.subVectors(J,Z);let q=t7.dot(FQ),N=e7.dot(FQ);if(N>=0&&q<=N)return Q.copy(Z);let O=q*X-Y*N;if(O<=0&&X>=0&&N<=0)return H=X/(X-N),Q.copy(W).addScaledVector(e7,H);let V=U*N-q*G;if(V<=0&&G-U>=0&&q-N>=0)return WZ.subVectors(Z,$),H=(G-U)/(G-U+(q-N)),Q.copy($).addScaledVector(WZ,H);let F=1/(V+O+E);return K=O*F,H=E*F,Q.copy(W).addScaledVector(t7,K).addScaledVector(e7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class o8{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q+=3)this.expandByPoint(k6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,W=J.count;Q<W;Q++)this.expandByPoint(k6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let W=k6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(W),this.max.copy(J).add(W),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let W=J.geometry;if(W!==void 0){let Z=W.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,k6);else k6.fromBufferAttribute(Z,K);k6.applyMatrix4(J.matrixWorld),this.expandByPoint(k6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();x1.copy(J.boundingBox)}else{if(W.boundingBox===null)W.computeBoundingBox();x1.copy(W.boundingBox)}x1.applyMatrix4(J.matrixWorld),this.union(x1)}}let $=J.children;for(let Z=0,K=$.length;Z<K;Z++)this.expandByObject($[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,k6),k6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,W;if(J.normal.x>0)Q=J.normal.x*this.min.x,W=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,W=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,W+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,W+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,W+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,W+=J.normal.z*this.min.z;return Q<=-J.constant&&W>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(d9),g1.subVectors(this.max,d9),J9.subVectors(J.a,d9),Q9.subVectors(J.b,d9),W9.subVectors(J.c,d9),W7.subVectors(Q9,J9),$7.subVectors(W9,Q9),I7.subVectors(J9,W9);let Q=[0,-W7.z,W7.y,0,-$7.z,$7.y,0,-I7.z,I7.y,W7.z,0,-W7.x,$7.z,0,-$7.x,I7.z,0,-I7.x,-W7.y,W7.x,0,-$7.y,$7.x,0,-I7.y,I7.x,0];if(!LQ(Q,J9,Q9,W9,g1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!LQ(Q,J9,Q9,W9,g1))return!1;return p1.crossVectors(W7,$7),Q=[p1.x,p1.y,p1.z],LQ(Q,J9,Q9,W9,g1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,k6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(k6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return d6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),d6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),d6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),d6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),d6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),d6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),d6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),d6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(d6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var d6=[new v,new v,new v,new v,new v,new v,new v,new v],k6=new v,x1=new o8,J9=new v,Q9=new v,W9=new v,W7=new v,$7=new v,I7=new v,d9=new v,g1=new v,p1=new v,A7=new v;function LQ(J,Q,W,$,Z){for(let K=0,H=J.length-3;K<=H;K+=3){A7.fromArray(J,K);let Y=Z.x*Math.abs(A7.x)+Z.y*Math.abs(A7.y)+Z.z*Math.abs(A7.z),X=Q.dot(A7),U=W.dot(A7),G=$.dot(A7);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var R8=new v,l1=new S0,eH=0;class A8 extends I6{constructor(J,Q,W=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=W,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?DJ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,W){J*=this.itemSize,W*=Q.itemSize;for(let $=0,Z=this.itemSize;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,W=this.count;Q<W;Q++)l1.fromBufferAttribute(this,Q),l1.applyMatrix3(J),this.setXY(Q,l1.x,l1.y);else if(this.itemSize===3)for(let Q=0,W=this.count;Q<W;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix3(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyMatrix4(J){for(let Q=0,W=this.count;Q<W;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix4(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)R8.fromBufferAttribute(this,Q),R8.applyNormalMatrix(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)R8.fromBufferAttribute(this,Q),R8.transformDirection(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let W=this.array[J*this.itemSize+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.array[J*this.itemSize+Q]=W,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):hW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):fW(J,this.array)}}class _J extends A8{constructor(J,Q,W){super(new Uint16Array(J),Q,W)}}class CJ extends A8{constructor(J,Q,W){super(new Uint32Array(J),Q,W)}}class e0 extends A8{constructor(J,Q,W){super(new Float32Array(J),Q,W)}}var JY=new o8,u9=new v,kQ=new v;class K6{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let W=this.center;if(Q!==void 0)W.copy(Q);else JY.setFromPoints(J).getCenter(W);let $=0;for(let Z=0,K=J.length;Z<K;Z++)$=Math.max($,W.distanceToSquared(J[Z]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let W=this.center.distanceToSquared(J);if(Q.copy(J),W>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;u9.subVectors(J,this.center);let Q=u9.lengthSq();if(Q>this.radius*this.radius){let W=Math.sqrt(Q),$=(W-this.radius)*0.5;this.center.addScaledVector(u9,$/W),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else kQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(u9.copy(J.center).add(kQ)),this.expandByPoint(u9.copy(J.center).sub(kQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var QY=0,Y6=new v0,VQ=new W8,$9=new v,Q6=new o8,c9=new o8,w8=new v;class M8 extends I6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QY++}),this.uuid=A6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((CH(J))?CJ:_J)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,W=0){this.groups.push({start:J,count:Q,materialIndex:W})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let W=this.attributes.normal;if(W!==void 0){let Z=new y0().getNormalMatrix(J);W.applyNormalMatrix(Z),W.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return Y6.makeRotationFromQuaternion(J),this.applyMatrix4(Y6),this}rotateX(J){return Y6.makeRotationX(J),this.applyMatrix4(Y6),this}rotateY(J){return Y6.makeRotationY(J),this.applyMatrix4(Y6),this}rotateZ(J){return Y6.makeRotationZ(J),this.applyMatrix4(Y6),this}translate(J,Q,W){return Y6.makeTranslation(J,Q,W),this.applyMatrix4(Y6),this}scale(J,Q,W){return Y6.makeScale(J,Q,W),this.applyMatrix4(Y6),this}lookAt(J){return VQ.lookAt(J),VQ.updateMatrix(),this.applyMatrix4(VQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($9).negate(),this.translate($9.x,$9.y,$9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let W=[];for(let $=0,Z=J.length;$<Z;$++){let K=J[$];W.push(K.x,K.y,K.z||0)}this.setAttribute("position",new e0(W,3))}else{let W=Math.min(J.length,Q.count);for(let $=0;$<W;$++){let Z=J[$];Q.setXYZ($,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)w0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new o8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(Q6.setFromBufferAttribute(Z),this.morphTargetsRelative)w8.addVectors(this.boundingBox.min,Q6.min),this.boundingBox.expandByPoint(w8),w8.addVectors(this.boundingBox.max,Q6.max),this.boundingBox.expandByPoint(w8);else this.boundingBox.expandByPoint(Q6.min),this.boundingBox.expandByPoint(Q6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))j0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new K6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){j0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let W=this.boundingSphere.center;if(Q6.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(c9.setFromBufferAttribute(H),this.morphTargetsRelative)w8.addVectors(Q6.min,c9.min),Q6.expandByPoint(w8),w8.addVectors(Q6.max,c9.max),Q6.expandByPoint(w8);else Q6.expandByPoint(c9.min),Q6.expandByPoint(c9.max)}Q6.getCenter(W);let $=0;for(let Z=0,K=J.count;Z<K;Z++)w8.fromBufferAttribute(J,Z),$=Math.max($,W.distanceToSquared(w8));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(w8.fromBufferAttribute(H,X),Y)$9.fromBufferAttribute(J,X),w8.add($9);$=Math.max($,W.distanceToSquared(w8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))j0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){j0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:W,normal:$,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==W.count)K=new A8(new Float32Array(4*W.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array(W.count);for(let B=0;B<W.count;B++)H[B]=new v,Y[B]=new v;let U=new v,G=new v,E=new v,q=new S0,N=new S0,O=new S0,V=new v,F=new v;function R(B,j,p){X[B]=X[j]=X[p]=1,U.fromBufferAttribute(W,B),G.fromBufferAttribute(W,j),E.fromBufferAttribute(W,p),q.fromBufferAttribute(Z,B),N.fromBufferAttribute(Z,j),O.fromBufferAttribute(Z,p),G.sub(U),E.sub(U),N.sub(q),O.sub(q);let S=1/(N.x*O.y-O.x*N.y);if(!isFinite(S))return;V.copy(G).multiplyScalar(O.y).addScaledVector(E,-N.y).multiplyScalar(S),F.copy(E).multiplyScalar(N.x).addScaledVector(G,-O.x).multiplyScalar(S),H[B].add(V),H[j].add(V),H[p].add(V),Y[B].add(F),Y[j].add(F),Y[p].add(F)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let B=0,j=z.length;B<j;++B){let p=z[B],S=p.start,g=p.count;for(let o=S,I=S+g;o<I;o+=3)R(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let w=new v,D=new v,C=new v,P=new v;function M(B){C.fromBufferAttribute($,B),P.copy(C);let j=H[B];w.copy(j),w.sub(C.multiplyScalar(C.dot(j))).normalize(),D.crossVectors(P,j);let S=D.dot(Y[B])<0?-1:1;K.setXYZW(B,w.x,w.y,w.z,S)}for(let B=0,j=W.count;B<j;++B)if(X[B])M(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let W=this.getAttribute("normal");if(W===void 0||W.count!==Q.count)W=new A8(new Float32Array(Q.count*3),3),this.setAttribute("normal",W);else for(let E=0,q=W.count;E<q;E++)W.setXYZ(E,0,0,0);let $=new v,Z=new v,K=new v,H=new v,Y=new v,X=new v,U=new v,G=new v;if(J)for(let E=0,q=J.count;E<q;E+=3){let N=J.getX(E+0),O=J.getX(E+1),V=J.getX(E+2);$.fromBufferAttribute(Q,N),Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,V),U.subVectors(K,Z),G.subVectors($,Z),U.cross(G),H.fromBufferAttribute(W,N),Y.fromBufferAttribute(W,O),X.fromBufferAttribute(W,V),H.add(U),Y.add(U),X.add(U),W.setXYZ(N,H.x,H.y,H.z),W.setXYZ(O,Y.x,Y.y,Y.z),W.setXYZ(V,X.x,X.y,X.z)}else for(let E=0,q=Q.count;E<q;E+=3)$.fromBufferAttribute(Q,E+0),Z.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),U.subVectors(K,Z),G.subVectors($,Z),U.cross(G),W.setXYZ(E+0,U.x,U.y,U.z),W.setXYZ(E+1,U.x,U.y,U.z),W.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),W.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,W=J.count;Q<W;Q++)w8.fromBufferAttribute(J,Q),w8.normalize(),J.setXYZ(Q,w8.x,w8.y,w8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,E=new X.constructor(Y.length*U),q=0,N=0;for(let O=0,V=Y.length;O<V;O++){if(H.isInterleavedBufferAttribute)q=Y[O]*H.data.stride+H.offset;else q=Y[O]*U;for(let F=0;F<U;F++)E[N++]=X[q++]}return new A8(E,U,G)}if(this.index===null)return w0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new M8,W=this.index.array,$=this.attributes;for(let H in $){let Y=$[H],X=J(Y,W);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,G=X.length;U<G;U++){let E=X[U],q=J(E,W);Y.push(q)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let W=this.attributes;for(let Y in W){let X=W[Y];J.data.attributes[Y]=X.toJSON(J.data)}let $={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,E=X.length;G<E;G++){let q=X[G];U.push(q.toJSON(J.data))}if(U.length>0)$[Y]=U,Z=!0}if(Z)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let W=J.index;if(W!==null)this.setIndex(W.clone());let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let E=0,q=G.length;E<q;E++)U.push(G[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _9{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=A6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,W){J*=this.stride,W*=Q.stride;for(let $=0,Z=this.stride;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=$Z(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let W=new this.array.constructor(J.arrayBuffers[Q]),$=new this.constructor(W,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=$Z(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let W={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return W.usage=this.usage,W}}function $Z(J){if(J.buffer._uuid===void 0)J.buffer._uuid=A6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var l8=new v;class H7{constructor(J,Q,W,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=W,this.normalized=$,this._normalizationScale=J!==void 0?DJ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,W=this.data.count;Q<W;Q++)l8.fromBufferAttribute(this,Q),l8.applyMatrix4(J),this.setXYZ(Q,l8.x,l8.y,l8.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)l8.fromBufferAttribute(this,Q),l8.applyNormalMatrix(J),this.setXYZ(Q,l8.x,l8.y,l8.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)l8.fromBufferAttribute(this,Q),l8.transformDirection(J),this.setXYZ(Q,l8.x,l8.y,l8.z);return this}getComponent(J,Q){let W=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.data.array[J*this.data.stride+this.offset+Q]=W,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){W1("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return new A8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new H7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){W1("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):hW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):fW(J,this.data.array)}}var DQ=new v,WY=new v,$Y=new y0;class w6{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,W,$){return this.normal.set(J,Q,W),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,W){let $=DQ.subVectors(W,Q).cross(WY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,W=!0){let $=J.delta(DQ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(W===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),W=this.distanceToPoint(J.end);return Q<0&&W>0||W<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let W=Q||$Y.getNormalMatrix(J),$=this.coplanarPoint(DQ).applyMatrix4(J),Z=this.normal.applyMatrix3(W).normalize();return this.constant=-$.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var ZY=0;class a8 extends I6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZY++}),this.uuid=A6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new P0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let W=J[Q];if(W===void 0){w0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){w0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(W);else if($&&$.isVector2&&(W&&W.isVector2)||$&&$.isEuler&&(W&&W.isEuler)||$&&$.isVector3&&(W&&W.isVector3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let W={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(W.uuid=this.uuid,W.type=this.type,W.blending=this.blending,W.side=this.side,W.shadowSide=this.shadowSide,W.vertexColors=this.vertexColors,W.opacity=this.opacity,W.transparent=this.transparent,W.blendSrc=this.blendSrc,W.blendDst=this.blendDst,W.blendEquation=this.blendEquation,W.blendSrcAlpha=this.blendSrcAlpha,W.blendDstAlpha=this.blendDstAlpha,W.blendEquationAlpha=this.blendEquationAlpha,W.blendColor=this.blendColor.getHex(),W.blendAlpha=this.blendAlpha,W.depthFunc=this.depthFunc,W.depthTest=this.depthTest,W.depthWrite=this.depthWrite,W.colorWrite=this.colorWrite,W.clipIntersection=this.clipIntersection,W.clipShadows=this.clipShadows,W.stencilWriteMask=this.stencilWriteMask,W.stencilFunc=this.stencilFunc,W.stencilRef=this.stencilRef,W.stencilFuncMask=this.stencilFuncMask,W.stencilFail=this.stencilFail,W.stencilZFail=this.stencilZFail,W.stencilZPass=this.stencilZPass,W.stencilWrite=this.stencilWrite,W.polygonOffset=this.polygonOffset,W.polygonOffsetFactor=this.polygonOffsetFactor,W.polygonOffsetUnits=this.polygonOffsetUnits,W.dithering=this.dithering,W.alphaTest=this.alphaTest,W.alphaHash=this.alphaHash,W.alphaToCoverage=this.alphaToCoverage,W.premultipliedAlpha=this.premultipliedAlpha,W.forceSinglePass=this.forceSinglePass,W.allowOverride=this.allowOverride,W.visible=this.visible,W.toneMapped=this.toneMapped,W.name=this.name,this.color&&this.color.isColor)W.color=this.color.getHex();if(this.roughness!==void 0)W.roughness=this.roughness;if(this.metalness!==void 0)W.metalness=this.metalness;if(this.sheen!==void 0)W.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)W.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)W.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)W.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)W.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)W.specular=this.specular.getHex();if(this.specularIntensity!==void 0)W.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)W.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)W.shininess=this.shininess;if(this.clearcoat!==void 0)W.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)W.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)W.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)W.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)W.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)W.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)W.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,W.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)W.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)W.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)W.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)W.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)W.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)W.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)W.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)W.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)W.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)W.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)W.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)W.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)W.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)W.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)W.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)W.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)W.lightMap=this.lightMap.toJSON(J).uuid,W.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)W.aoMap=this.aoMap.toJSON(J).uuid,W.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)W.bumpMap=this.bumpMap.toJSON(J).uuid,W.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)W.normalMap=this.normalMap.toJSON(J).uuid,W.normalMapType=this.normalMapType,W.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)W.displacementMap=this.displacementMap.toJSON(J).uuid,W.displacementScale=this.displacementScale,W.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)W.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)W.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)W.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)W.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)W.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)W.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(W.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)W.combine=this.combine}if(this.envMapRotation!==void 0)W.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)W.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)W.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)W.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)W.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)W.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)W.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)W.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)W.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)W.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)W.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)W.size=this.size;if(this.sizeAttenuation!==void 0)W.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)W.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)W.rotation=this.rotation;if(this.depthPacking!==void 0)W.depthPacking=this.depthPacking;if(this.linewidth!==void 0)W.linewidth=this.linewidth;if(this.linecap!==void 0)W.linecap=this.linecap;if(this.linejoin!==void 0)W.linejoin=this.linejoin;if(this.dashSize!==void 0)W.dashSize=this.dashSize;if(this.gapSize!==void 0)W.gapSize=this.gapSize;if(this.scale!==void 0)W.scale=this.scale;if(this.wireframe!==void 0)W.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)W.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)W.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)W.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)W.flatShading=this.flatShading;if(this.fog!==void 0)W.fog=this.fog;if(Object.keys(this.userData).length>0)W.userData=this.userData;function $(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=$(J.textures),K=$(J.images);if(Z.length>0)W.textures=Z;if(K.length>0)W.images=K}return W}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new P0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((W)=>new w6().fromJSON(W));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];this.normalScale=new S0().fromArray(W)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new S0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,W=null;if(Q!==null){let $=Q.length;W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Q[Z].clone()}return this.clippingPlanes=W,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class G1 extends a8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var Z9,n9=new v,K9=new v,H9=new v,Y9=new S0,s9=new S0,T5=new v0,m1=new v,i9=new v,d1=new v,ZZ=new S0,BQ=new S0,KZ=new S0;class PJ extends W8{constructor(J=new G1){super();if(this.isSprite=!0,this.type="Sprite",Z9===void 0){Z9=new M8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),W=new _9(Q,5);Z9.setIndex([0,1,2,0,2,3]),Z9.setAttribute("position",new H7(W,3,0,!1)),Z9.setAttribute("uv",new H7(W,2,3,!1))}this.geometry=Z9,this.material=J,this.center=new S0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)j0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(K9.setFromMatrixScale(this.matrixWorld),T5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),H9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)K9.multiplyScalar(-H9.z);let W=this.material.rotation,$,Z;if(W!==0)Z=Math.cos(W),$=Math.sin(W);let K=this.center;u1(m1.set(-0.5,-0.5,0),H9,K,K9,$,Z),u1(i9.set(0.5,-0.5,0),H9,K,K9,$,Z),u1(d1.set(0.5,0.5,0),H9,K,K9,$,Z),ZZ.set(0,0),BQ.set(1,0),KZ.set(1,1);let H=J.ray.intersectTriangle(m1,i9,d1,!1,n9);if(H===null){if(u1(i9.set(-0.5,0.5,0),H9,K,K9,$,Z),BQ.set(0,1),H=J.ray.intersectTriangle(m1,d1,i9,!1,n9),H===null)return}let Y=J.ray.origin.distanceTo(n9);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:n9.clone(),uv:W6.getInterpolation(n9,m1,i9,d1,ZZ,BQ,KZ,new S0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function u1(J,Q,W,$,Z,K){if(Y9.subVectors(J,W).addScalar(0.5).multiply($),Z!==void 0)s9.x=K*Y9.x-Z*Y9.y,s9.y=Z*Y9.x+K*Y9.y;else s9.copy(Y9);J.copy(Q),J.x+=s9.x,J.y+=s9.y,J.applyMatrix4(T5)}var u6=new v,zQ=new v,c1=new v,n1=new v;class C9{constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,u6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let W=Q.dot(this.direction);if(W<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,W)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=u6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return u6.copy(this.origin).addScaledVector(this.direction,Q),u6.distanceToSquared(J)}distanceSqToSegment(J,Q,W,$){zQ.copy(J).add(Q).multiplyScalar(0.5),c1.copy(Q).sub(J).normalize(),n1.copy(this.origin).sub(zQ);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(c1),H=n1.dot(this.direction),Y=-n1.dot(c1),X=n1.lengthSq(),U=Math.abs(1-K*K),G,E,q,N;if(U>0)if(G=K*Y-H,E=K*H-Y,N=Z*U,G>=0)if(E>=-N)if(E<=N){let O=1/U;G*=O,E*=O,q=G*(G+K*E+2*H)+E*(K*G+E+2*Y)+X}else E=Z,G=Math.max(0,-(K*E+H)),q=-G*G+E*(E+2*Y)+X;else E=-Z,G=Math.max(0,-(K*E+H)),q=-G*G+E*(E+2*Y)+X;else if(E<=-N)G=Math.max(0,-(-K*Z+H)),E=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),q=-G*G+E*(E+2*Y)+X;else if(E<=N)G=0,E=Math.min(Math.max(-Z,-Y),Z),q=E*(E+2*Y)+X;else G=Math.max(0,-(K*Z+H)),E=G>0?Z:Math.min(Math.max(-Z,-Y),Z),q=-G*G+E*(E+2*Y)+X;else E=K>0?-Z:Z,G=Math.max(0,-(K*E+H)),q=-G*G+E*(E+2*Y)+X;if(W)W.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(zQ).addScaledVector(c1,E);return q}intersectSphere(J,Q){if(J.radius<0)return null;u6.subVectors(J.center,this.origin);let W=u6.dot(this.direction),$=u6.dot(u6)-W*W,Z=J.radius*J.radius;if($>Z)return null;let K=Math.sqrt(Z-$),H=W-K,Y=W+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let W=-(this.origin.dot(J.normal)+J.constant)/Q;return W>=0?W:null}intersectPlane(J,Q){let W=this.distanceToPlane(J);if(W===null)return null;return this.at(W,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let W,$,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)W=(J.min.x-E.x)*X,$=(J.max.x-E.x)*X;else W=(J.max.x-E.x)*X,$=(J.min.x-E.x)*X;if(U>=0)Z=(J.min.y-E.y)*U,K=(J.max.y-E.y)*U;else Z=(J.max.y-E.y)*U,K=(J.min.y-E.y)*U;if(W>K||Z>$)return null;if(Z>W||isNaN(W))W=Z;if(K<$||isNaN($))$=K;if(G>=0)H=(J.min.z-E.z)*G,Y=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,Y=(J.min.z-E.z)*G;if(W>Y||H>$)return null;if(H>W||W!==W)W=H;if(Y<$||$!==$)$=Y;if($<0)return null;return this.at(W>=0?W:$,Q)}intersectsBox(J){return this.intersectBox(J,u6)!==null}intersectTriangle(J,Q,W,$,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-K.x,E=J.y-K.y,q=J.z-K.z,N=Q.x-K.x,O=Q.y-K.y,V=Q.z-K.z,F=W.x-K.x,R=W.y-K.y,z=W.z-K.z,w=Math.abs(Y),D=Math.abs(X),C=Math.abs(U),P,M,B,j,p,S,g,o,I,c,a,x;if(w>=D&&w>=C)if(B=Y,S=G,I=N,x=F,Y>=0)P=X,M=U,j=E,p=q,g=O,o=V,c=R,a=z;else P=U,M=X,j=q,p=E,g=V,o=O,c=z,a=R;else if(D>=C)if(B=X,S=E,I=O,x=R,X>=0)P=U,M=Y,j=q,p=G,g=V,o=N,c=z,a=F;else P=Y,M=U,j=G,p=q,g=N,o=V,c=F,a=z;else if(B=U,S=q,I=V,x=z,U>=0)P=Y,M=X,j=G,p=E,g=N,o=O,c=F,a=R;else P=X,M=Y,j=E,p=G,g=O,o=N,c=R,a=F;if(B===0)return null;let K0=P/B,u=M/B,t=1/B,W0=j-K0*S,D0=p-u*S,i=g-K0*I,Q0=o-u*I,k0=c-K0*x,I0=a-u*x,A0=k0*Q0-I0*i,V0=W0*I0-D0*k0,a0=i*D0-Q0*W0;if($){if(A0<0||V0<0||a0<0)return null}else if((A0<0||V0<0||a0<0)&&(A0>0||V0>0||a0>0))return null;let m0=A0+V0+a0;if(m0===0)return null;let b0=t*(A0*S+V0*I+a0*x);if(m0>0?b0<0:b0>0)return null;return this.at(b0/m0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class G6 extends a8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new P0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var HZ=new v0,T7=new C9,s1=new K6,YZ=new v,i1=new v,o1=new v,a1=new v,wQ=new v,r1=new v,XZ=new v,t1=new v;class C8 extends W8{constructor(J=new M8,Q=new G6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let W=this.geometry,$=W.attributes.position,Z=W.morphAttributes.position,K=W.morphTargetsRelative;Q.fromBufferAttribute($,J);let H=this.morphTargetInfluences;if(Z&&H){r1.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],G=Z[Y];if(U===0)continue;if(wQ.fromBufferAttribute(G,J),K)r1.addScaledVector(wQ,U);else r1.addScaledVector(wQ.sub(Q),U)}Q.add(r1)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.material,Z=this.matrixWorld;if($===void 0)return;if(W.boundingSphere===null)W.computeBoundingSphere();if(s1.copy(W.boundingSphere),s1.applyMatrix4(Z),T7.copy(J.ray).recast(J.near),s1.containsPoint(T7.origin)===!1){if(T7.intersectSphere(s1,YZ)===null)return;if(T7.origin.distanceToSquared(YZ)>(J.far-J.near)**2)return}if(HZ.copy(Z).invert(),T7.copy(J.ray).applyMatrix4(HZ),W.boundingBox!==null){if(T7.intersectsBox(W.boundingBox)===!1)return}this._computeIntersections(J,Q,T7)}_computeIntersections(J,Q,W){let $,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,E=Z.groups,q=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let N=0,O=E.length;N<O;N++){let V=E[N],F=K[V.materialIndex],R=Math.max(V.start,q.start),z=Math.min(H.count,Math.min(V.start+V.count,q.start+q.count));for(let w=R,D=z;w<D;w+=3){let C=H.getX(w),P=H.getX(w+1),M=H.getX(w+2);if($=e1(this,F,J,W,X,U,G,C,P,M),$)$.faceIndex=Math.floor(w/3),$.face.materialIndex=V.materialIndex,Q.push($)}}else{let N=Math.max(0,q.start),O=Math.min(H.count,q.start+q.count);for(let V=N,F=O;V<F;V+=3){let R=H.getX(V),z=H.getX(V+1),w=H.getX(V+2);if($=e1(this,K,J,W,X,U,G,R,z,w),$)$.faceIndex=Math.floor(V/3),Q.push($)}}else if(Y!==void 0)if(Array.isArray(K))for(let N=0,O=E.length;N<O;N++){let V=E[N],F=K[V.materialIndex],R=Math.max(V.start,q.start),z=Math.min(Y.count,Math.min(V.start+V.count,q.start+q.count));for(let w=R,D=z;w<D;w+=3){let C=w,P=w+1,M=w+2;if($=e1(this,F,J,W,X,U,G,C,P,M),$)$.faceIndex=Math.floor(w/3),$.face.materialIndex=V.materialIndex,Q.push($)}}else{let N=Math.max(0,q.start),O=Math.min(Y.count,q.start+q.count);for(let V=N,F=O;V<F;V+=3){let R=V,z=V+1,w=V+2;if($=e1(this,K,J,W,X,U,G,R,z,w),$)$.faceIndex=Math.floor(V/3),Q.push($)}}}}function KY(J,Q,W,$,Z,K,H,Y){let X;if(Q.side===1)X=$.intersectTriangle(H,K,Z,!0,Y);else X=$.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;t1.copy(Y),t1.applyMatrix4(J.matrixWorld);let U=W.ray.origin.distanceTo(t1);if(U<W.near||U>W.far)return null;return{distance:U,point:t1.clone(),object:J}}function e1(J,Q,W,$,Z,K,H,Y,X,U){J.getVertexPosition(Y,i1),J.getVertexPosition(X,o1),J.getVertexPosition(U,a1);let G=KY(J,Q,W,$,i1,o1,a1,XZ);if(G){let E=new v;if(W6.getBarycoord(XZ,i1,o1,a1,E),Z)G.uv=W6.getInterpolatedAttribute(Z,Y,X,U,E,new S0);if(K)G.uv1=W6.getInterpolatedAttribute(K,Y,X,U,E,new S0);if(H){if(G.normal=W6.getInterpolatedAttribute(H,Y,X,U,E,new v),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let q={a:Y,b:X,c:U,normal:new v,materialIndex:0};W6.getNormal(i1,o1,a1,q.normal),G.face=q,G.barycoord=E}return G}var o9=new J8,UZ=new J8,GZ=new J8,HY=new J8,EZ=new v0,JJ=new v,_Q=new K6,qZ=new v0,CQ=new C9;class IJ extends C8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new v0,this.bindMatrixInverse=new v0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new o8;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,JJ),this.boundingBox.expandByPoint(JJ)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new K6;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,JJ),this.boundingSphere.expandByPoint(JJ)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let W=this.material,$=this.matrixWorld;if(W===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(_Q.copy(this.boundingSphere),_Q.applyMatrix4($),J.ray.intersectsSphere(_Q)===!1)return;if(qZ.copy($).invert(),CQ.copy(J.ray).applyMatrix4(qZ),this.boundingBox!==null){if(CQ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,CQ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new J8,Q=this.geometry.attributes.skinWeight;for(let W=0,$=Q.count;W<$;W++){J.fromBufferAttribute(Q,W);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW(W,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else w0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let W=this.skeleton,$=this.geometry;if(UZ.fromBufferAttribute($.attributes.skinIndex,J),GZ.fromBufferAttribute($.attributes.skinWeight,J),Q.isVector4)o9.copy(Q),Q.set(0,0,0,0);else o9.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);o9.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=GZ.getComponent(Z);if(K!==0){let H=UZ.getComponent(Z);EZ.multiplyMatrices(W.bones[H].matrixWorld,W.boneInverses[H]),Q.addScaledVector(HY.copy(o9).applyMatrix4(EZ),K)}}if(Q.isVector4)Q.w=o9.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class E1 extends W8{constructor(){super();this.isBone=!0,this.type="Bone"}}class q1 extends G8{constructor(J=null,Q=1,W=1,$,Z,K,H,Y,X=1003,U=1003,G,E){super(null,K,H,Y,X,U,$,Z,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:W},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var NZ=new v0,YY=new v0;class N1{constructor(J=[],Q=[]){this.uuid=A6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){w0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let W=0,$=this.bones.length;W<$;W++)this.boneInverses.push(new v0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let W=new v0;if(this.bones[J])W.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(W)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W)W.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W){if(W.parent&&W.parent.isBone)W.matrix.copy(W.parent.matrixWorld).invert(),W.matrix.multiply(W.matrixWorld);else W.matrix.copy(W.matrixWorld);W.matrix.decompose(W.position,W.quaternion,W.scale)}}}update(){let J=this.bones,Q=this.boneInverses,W=this.boneMatrices,$=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:YY;NZ.multiplyMatrices(H,Q[Z]),NZ.toArray(W,Z*16)}if($!==null)$.needsUpdate=!0}clone(){return new N1(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let W=new q1(Q,J,J,1023,1015);return W.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=W,this}getBoneByName(J){for(let Q=0,W=this.bones.length;Q<W;Q++){let $=this.bones[Q];if($.name===J)return $}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let W=0,$=J.bones.length;W<$;W++){let Z=J.bones[W],K=Q[Z];if(K===void 0)w0("Skeleton: No bone found with UUID:",Z),K=new E1;this.bones.push(K),this.boneInverses.push(new v0().fromArray(J.boneInverses[W]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,W=this.boneInverses;for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];J.bones.push(K.uuid);let H=W[$];J.boneInverses.push(H.toArray())}return J}}class Y7 extends A8{constructor(J,Q,W,$=1){super(J,Q,W);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var X9=new v0,FZ=new v0,QJ=[],OZ=new o8,XY=new v0,a9=new C8,r9=new K6;class AJ extends C8{constructor(J,Q,W){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new Y7(new Float32Array(W*16),16),this.instanceColor=null,this.morphTexture=null,this.count=W,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<W;$++)this.setMatrixAt($,XY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new o8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,X9),OZ.copy(J.boundingBox).applyMatrix4(X9),this.boundingBox.union(OZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new K6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,X9),r9.copy(J.boundingSphere).applyMatrix4(X9),this.boundingSphere.union(r9)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let W=Q.morphTargetInfluences,$=this.morphTexture.source.data.data,Z=W.length+1,K=J*Z+1;for(let H=0;H<W.length;H++)W[H]=$[K+H]}raycast(J,Q){let W=this.matrixWorld,$=this.count;if(a9.geometry=this.geometry,a9.material=this.material,a9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(r9.copy(this.boundingSphere),r9.applyMatrix4(W),J.ray.intersectsSphere(r9)===!1)return;for(let Z=0;Z<$;Z++){this.getMatrixAt(Z,X9),FZ.multiplyMatrices(W,X9),a9.matrixWorld=FZ,a9.raycast(J,QJ);for(let K=0,H=QJ.length;K<H;K++){let Y=QJ[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}QJ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new Y7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let W=Q.morphTargetInfluences,$=W.length+1;if(this.morphTexture===null)this.morphTexture=new q1(new Float32Array($*this.count),$,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<W.length;X++)K+=W[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=$*J;return Z[Y]=H,Z.set(W,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var S7=new K6,UY=new S0(0.5,0.5),WJ=new v;class y7{constructor(J=new w6,Q=new w6,W=new w6,$=new w6,Z=new w6,K=new w6){this.planes=[J,Q,W,$,Z,K]}set(J,Q,W,$,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(W),H[3].copy($),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let W=0;W<6;W++)Q[W].copy(J.planes[W]);return this}setFromProjectionMatrix(J,Q=2000,W=!1){let $=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],E=Z[6],q=Z[7],N=Z[8],O=Z[9],V=Z[10],F=Z[11],R=Z[12],z=Z[13],w=Z[14],D=Z[15];if($[0].setComponents(X-K,q-U,F-N,D-R).normalize(),$[1].setComponents(X+K,q+U,F+N,D+R).normalize(),$[2].setComponents(X+H,q+G,F+O,D+z).normalize(),$[3].setComponents(X-H,q-G,F-O,D-z).normalize(),W)$[4].setComponents(Y,E,V,w).normalize(),$[5].setComponents(X-Y,q-E,F-V,D-w).normalize();else if($[4].setComponents(X-Y,q-E,F-V,D-w).normalize(),Q===2000)$[5].setComponents(X+Y,q+E,F+V,D+w).normalize();else if(Q===2001)$[5].setComponents(Y,E,V,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();S7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();S7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(S7)}intersectsSprite(J){S7.center.set(0,0,0);let Q=UY.distanceTo(J.center);return S7.radius=0.7071067811865476+Q,S7.applyMatrix4(J.matrixWorld),this.intersectsSphere(S7)}intersectsSphere(J){let Q=this.planes,W=J.center,$=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(W)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let W=0;W<6;W++){let $=Q[W];if(WJ.x=$.normal.x>0?J.max.x:J.min.x,WJ.y=$.normal.y>0?J.max.y:J.min.y,WJ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(WJ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var RZ=new v0;class TJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,W=this._frustums;for(let $=0;$<Q.length;$++){let Z=Q[$];if(RZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W[$]===void 0)W[$]=new y7;W[$].setFromProjectionMatrix(RZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,W=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new y7;Q[$].copy(W[$])}return this._count=J._count,this}clone(){return new TJ().copy(this)}}class F1 extends a8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new P0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var UJ=new v,GJ=new v,MZ=new v0,t9=new C9,$J=new K6,PQ=new v,LZ=new v;class P9 extends W8{constructor(J=new M8,Q=new F1){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[0];for(let $=1,Z=Q.count;$<Z;$++)UJ.fromBufferAttribute(Q,$-1),GJ.fromBufferAttribute(Q,$),W[$]=W[$-1],W[$]+=UJ.distanceTo(GJ);J.setAttribute("lineDistance",new e0(W,1))}else w0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Line.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if($J.copy(W.boundingSphere),$J.applyMatrix4($),$J.radius+=Z,J.ray.intersectsSphere($J)===!1)return;MZ.copy($).invert(),t9.copy(J.ray).applyMatrix4(MZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=W.index,E=W.attributes.position;if(U!==null){let q=Math.max(0,K.start),N=Math.min(U.count,K.start+K.count);for(let O=q,V=N-1;O<V;O+=X){let F=U.getX(O),R=U.getX(O+1),z=ZJ(this,J,t9,Y,F,R,O);if(z)Q.push(z)}if(this.isLineLoop){let O=U.getX(N-1),V=U.getX(q),F=ZJ(this,J,t9,Y,O,V,N-1);if(F)Q.push(F)}}else{let q=Math.max(0,K.start),N=Math.min(E.count,K.start+K.count);for(let O=q,V=N-1;O<V;O+=X){let F=ZJ(this,J,t9,Y,O,O+1,O);if(F)Q.push(F)}if(this.isLineLoop){let O=ZJ(this,J,t9,Y,N-1,q,N-1);if(O)Q.push(O)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function ZJ(J,Q,W,$,Z,K,H){let Y=J.geometry.attributes.position;if(UJ.fromBufferAttribute(Y,Z),GJ.fromBufferAttribute(Y,K),W.distanceSqToSegment(UJ,GJ,PQ,LZ)>$)return;PQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(PQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:LZ.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var kZ=new v,VZ=new v;class SJ extends P9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[];for(let $=0,Z=Q.count;$<Z;$+=2)kZ.fromBufferAttribute(Q,$),VZ.fromBufferAttribute(Q,$+1),W[$]=$===0?0:W[$-1],W[$+1]=W[$]+kZ.distanceTo(VZ);J.setAttribute("lineDistance",new e0(W,1))}else w0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jJ extends P9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class O1 extends a8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var DZ=new v0,TQ=new C9,KJ=new K6,HJ=new v;class vJ extends W8{constructor(J=new M8,Q=new O1){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Points.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(KJ.copy(W.boundingSphere),KJ.applyMatrix4($),KJ.radius+=Z,J.ray.intersectsSphere(KJ)===!1)return;DZ.copy($).invert(),TQ.copy(J.ray).applyMatrix4(DZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=W.index,G=W.attributes.position;if(X!==null){let E=Math.max(0,K.start),q=Math.min(X.count,K.start+K.count);for(let N=E,O=q;N<O;N++){let V=X.getX(N);HJ.fromBufferAttribute(G,V),BZ(HJ,V,Y,$,J,Q,this)}}else{let E=Math.max(0,K.start),q=Math.min(G.count,K.start+K.count);for(let N=E,O=q;N<O;N++)HJ.fromBufferAttribute(G,N),BZ(HJ,N,Y,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function BZ(J,Q,W,$,Z,K,H){let Y=TQ.distanceSqToPoint(J);if(Y<W){let X=new v;TQ.closestPointToPoint(J,X),X.applyMatrix4($);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class yJ extends G8{constructor(J=[],Q=301,W,$,Z,K,H,Y,X,U){super(J,Q,W,$,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class I9 extends G8{constructor(J,Q,W,$,Z,K,H,Y,X){super(J,Q,W,$,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class E7 extends G8{constructor(J,Q,W=1014,$,Z,K,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,$,Z,K,H,Y,U,W,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new X1(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class hJ extends E7{constructor(J,Q=1014,W=301,$,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,W,$,Z,K,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class fJ extends G8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class q7 extends M8{constructor(J=1,Q=1,W=1,$=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:W,widthSegments:$,heightSegments:Z,depthSegments:K};let H=this;$=Math.floor($),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],G=[],E=0,q=0;N("z","y","x",-1,-1,W,Q,J,K,Z,0),N("z","y","x",1,-1,W,Q,-J,K,Z,1),N("x","z","y",1,1,J,W,Q,$,K,2),N("x","z","y",1,-1,J,W,-Q,$,K,3),N("x","y","z",1,-1,J,Q,W,$,Z,4),N("x","y","z",-1,-1,J,Q,-W,$,Z,5),this.setIndex(Y),this.setAttribute("position",new e0(X,3)),this.setAttribute("normal",new e0(U,3)),this.setAttribute("uv",new e0(G,2));function N(O,V,F,R,z,w,D,C,P,M,B){let j=w/P,p=D/M,S=w/2,g=D/2,o=C/2,I=P+1,c=M+1,a=0,x=0,K0=new v;for(let u=0;u<c;u++){let t=u*p-g;for(let W0=0;W0<I;W0++){let D0=W0*j-S;K0[O]=D0*R,K0[V]=t*z,K0[F]=o,X.push(K0.x,K0.y,K0.z),K0[O]=0,K0[V]=0,K0[F]=C>0?1:-1,U.push(K0.x,K0.y,K0.z),G.push(W0/P),G.push(1-u/M),a+=1}}for(let u=0;u<M;u++)for(let t=0;t<P;t++){let W0=E+t+I*u,D0=E+t+I*(u+1),i=E+(t+1)+I*(u+1),Q0=E+(t+1)+I*u;Y.push(W0,D0,Q0),Y.push(D0,i,Q0),x+=6}H.addGroup(q,x,B),q+=x,E+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new q7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class R1 extends M8{constructor(J=1,Q=32,W=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:W,thetaLength:$},Q=Math.max(3,Q);let Z=[],K=[],H=[],Y=[],X=new v,U=new S0;K.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let G=0,E=3;G<=Q;G++,E+=3){let q=W+G/Q*$;X.x=J*Math.cos(q),X.y=J*Math.sin(q),K.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(K[E]/J+1)/2,U.y=(K[E+1]/J+1)/2,Y.push(U.x,U.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new e0(K,3)),this.setAttribute("normal",new e0(H,3)),this.setAttribute("uv",new e0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R1(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class M1 extends M8{constructor(J=1,Q=1,W=1,$=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:W,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;$=Math.floor($),Z=Math.floor(Z);let U=[],G=[],E=[],q=[],N=0,O=[],V=W/2,F=0;if(R(),K===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(U),this.setAttribute("position",new e0(G,3)),this.setAttribute("normal",new e0(E,3)),this.setAttribute("uv",new e0(q,2));function R(){let w=new v,D=new v,C=0,P=(Q-J)/W;for(let M=0;M<=Z;M++){let B=[],j=M/Z,p=j*(Q-J)+J;for(let S=0;S<=$;S++){let g=S/$,o=g*Y+H,I=Math.sin(o),c=Math.cos(o);D.x=p*I,D.y=-j*W+V,D.z=p*c,G.push(D.x,D.y,D.z),w.set(I,P,c).normalize(),E.push(w.x,w.y,w.z),q.push(g,1-j),B.push(N++)}O.push(B)}for(let M=0;M<$;M++)for(let B=0;B<Z;B++){let j=O[B][M],p=O[B+1][M],S=O[B+1][M+1],g=O[B][M+1];if(J>0||B!==0)U.push(j,p,g),C+=3;if(Q>0||B!==Z-1)U.push(p,S,g),C+=3}X.addGroup(F,C,0),F+=C}function z(w){let D=N,C=new S0,P=new v,M=0,B=w===!0?J:Q,j=w===!0?1:-1;for(let S=1;S<=$;S++)G.push(0,V*j,0),E.push(0,j,0),q.push(0.5,0.5),N++;let p=N;for(let S=0;S<=$;S++){let o=S/$*Y+H,I=Math.cos(o),c=Math.sin(o);P.x=B*c,P.y=V*j,P.z=B*I,G.push(P.x,P.y,P.z),E.push(0,j,0),C.x=I*0.5+0.5,C.y=c*0.5*j+0.5,q.push(C.x,C.y),N++}for(let S=0;S<$;S++){let g=D+S,o=p+S;if(w===!0)U.push(o,o+1,g);else U.push(o+1,o,g);M+=3}X.addGroup(F,M,w===!0?1:2),F+=M}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M1(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class o6 extends M8{constructor(J=1,Q=1,W=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:W,heightSegments:$};let Z=J/2,K=Q/2,H=Math.floor(W),Y=Math.floor($),X=H+1,U=Y+1,G=J/H,E=Q/Y,q=[],N=[],O=[],V=[];for(let F=0;F<U;F++){let R=F*E-K;for(let z=0;z<X;z++){let w=z*G-Z;N.push(w,-R,0),O.push(0,0,1),V.push(z/H),V.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let R=0;R<H;R++){let z=R+X*F,w=R+X*(F+1),D=R+1+X*(F+1),C=R+1+X*F;q.push(z,w,C),q.push(w,D,C)}this.setIndex(q),this.setAttribute("position",new e0(N,3)),this.setAttribute("normal",new e0(O,3)),this.setAttribute("uv",new e0(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o6(J.width,J.height,J.widthSegments,J.heightSegments)}}class l7 extends M8{constructor(J=1,Q=32,W=16,$=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:W,phiStart:$,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),W=Math.max(2,Math.floor(W));let Y=Math.min(K+H,Math.PI),X=0,U=[],G=new v,E=new v,q=[],N=[],O=[],V=[];for(let F=0;F<=W;F++){let R=[],z=F/W,w=K+z*H,D=J*Math.cos(w),C=Math.sqrt(J*J-D*D),P=0;if(F===0&&K===0)P=0.5/Q;else if(F===W&&Y===Math.PI)P=-0.5/Q;for(let M=0;M<=Q;M++){let B=M/Q,j=$+B*Z;G.x=-C*Math.cos(j),G.y=D,G.z=C*Math.sin(j),N.push(G.x,G.y,G.z),E.copy(G).normalize(),O.push(E.x,E.y,E.z),V.push(B+P,1-z),R.push(X++)}U.push(R)}for(let F=0;F<W;F++)for(let R=0;R<Q;R++){let z=U[F][R+1],w=U[F][R],D=U[F+1][R],C=U[F+1][R+1];if(F!==0||K>0)q.push(z,w,C);if(F!==W-1||Y<Math.PI)q.push(w,D,C)}this.setIndex(q),this.setAttribute("position",new e0(N,3)),this.setAttribute("normal",new e0(O,3)),this.setAttribute("uv",new e0(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new l7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class L1 extends M8{constructor(J=1,Q=0.4,W=12,$=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:W,tubularSegments:$,arc:Z,thetaStart:K,thetaLength:H},W=Math.floor(W),$=Math.floor($);let Y=[],X=[],U=[],G=[],E=new v,q=new v,N=new v;for(let O=0;O<=W;O++){let V=K+O/W*H;for(let F=0;F<=$;F++){let R=F/$*Z;q.x=(J+Q*Math.cos(V))*Math.cos(R),q.y=(J+Q*Math.cos(V))*Math.sin(R),q.z=Q*Math.sin(V),X.push(q.x,q.y,q.z),E.x=J*Math.cos(R),E.y=J*Math.sin(R),N.subVectors(q,E).normalize(),U.push(N.x,N.y,N.z),G.push(F/$),G.push(O/W)}}for(let O=1;O<=W;O++)for(let V=1;V<=$;V++){let F=($+1)*O+V-1,R=($+1)*(O-1)+V-1,z=($+1)*(O-1)+V,w=($+1)*O+V;Y.push(F,R,w),Y.push(R,z,w)}this.setIndex(Y),this.setAttribute("position",new e0(X,3)),this.setAttribute("normal",new e0(U,3)),this.setAttribute("uv",new e0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L1(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function m7(J){let Q={};for(let W in J){Q[W]={};for(let $ in J[W]){let Z=J[W][$];if(zZ(Z))if(Z.isRenderTargetTexture)w0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[W][$]=null;else Q[W][$]=Z.clone();else if(Array.isArray(Z))if(zZ(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[W][$]=K}else Q[W][$]=Z.slice();else Q[W][$]=Z}}return Q}function x8(J){let Q={};for(let W=0;W<J.length;W++){let $=m7(J[W]);for(let Z in $)Q[Z]=$[Z]}return Q}function zZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function GY(J){let Q=[];for(let W=0;W<J.length;W++)Q.push(J[W].clone());return Q}function pW(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return p0.workingColorSpace}var S5={clone:m7,merge:x8},EY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class E6 extends a8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EY,this.fragmentShader=qY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=m7(J.uniforms),this.uniformsGroups=GY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let K=this.uniforms[$].value;if(K&&K.isTexture)Q.uniforms[$]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[$]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[$]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[$]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[$]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[$]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[$]={type:"m4",value:K.toArray()};else Q.uniforms[$]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let W={};for(let $ in this.extensions)if(this.extensions[$]===!0)W[$]=!0;if(Object.keys(W).length>0)Q.extensions=W;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let W in J.uniforms){let $=J.uniforms[W];switch(this.uniforms[W]={},$.type){case"t":this.uniforms[W].value=Q[$.value]||null;break;case"c":this.uniforms[W].value=new P0().setHex($.value);break;case"v2":this.uniforms[W].value=new S0().fromArray($.value);break;case"v3":this.uniforms[W].value=new v().fromArray($.value);break;case"v4":this.uniforms[W].value=new J8().fromArray($.value);break;case"m3":this.uniforms[W].value=new y0().fromArray($.value);break;case"m4":this.uniforms[W].value=new v0().fromArray($.value);break;default:this.uniforms[W].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)this.extensions[W]=J.extensions[W];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class lW extends E6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class N7 extends a8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new P0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new P0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new S0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r8 extends N7{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new S0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return d0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new P0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new P0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new P0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return j7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){j7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class mW extends a8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class dW extends a8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function K7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function e9(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function NY(J){function Q(Z,K){return J[Z]-J[K]}let W=J.length,$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Z;return $.sort(Q),$}function wZ(J,Q,W){let $=J.length,Z=new J.constructor($);for(let K=0,H=0;H!==$;++K){let Y=W[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function FY(J,Q,W,$){let Z=1,K=J[0];while(K!==void 0&&K[$]===void 0)K=J[Z++];if(K===void 0)return;let H=K[$];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[$],H!==void 0)Q.push(K.time),H.toArray(W,W.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(H);K=J[Z++]}while(K!==void 0)}class a6{constructor(J,Q,W,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(W),this.sampleValues=Q,this.valueSize=W,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,W=this._cachedIndex,$=Q[W],Z=Q[W-1];J:{Q:{let K;W:{$:if(!(J<$)){for(let H=W+2;;){if($===void 0){if(J<Z)break $;return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}if(W===H)break;if(Z=$,$=Q[++W],J<$)break Q}K=Q.length;break W}if(!(J>=Z)){let H=Q[1];if(J<H)W=2,Z=H;for(let Y=W-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===Y)break;if($=Z,Z=Q[--W-1],J>=Z)break Q}K=W,W=0;break W}break J}while(W<K){let H=W+K>>>1;if(J<Q[H])K=H;else W=H+1}if($=Q[W],Z=Q[W-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}this._cachedIndex=W,this.intervalChanged_(W,Z,$)}return this.interpolate_(W,Z,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$;for(let K=0;K!==$;++K)Q[K]=W[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class uW extends a6{constructor(J,Q,W,$){super(J,Q,W,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,W){let $=this.parameterPositions,Z=J-2,K=J+1,H=$[Z],Y=$[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-W;break;case 2402:Z=$.length-2,H=Q+$[Z]-$[Z+1];break;default:Z=J,H=W}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*W-Q;break;case 2402:K=1,Y=W+$[1]-$[0];break;default:K=J-1,Y=Q}let X=(W-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-W),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,q=this._weightNext,N=(W-Q)/($-Q),O=N*N,V=O*N,F=-E*V+2*E*O-E*N,R=(1+E)*V+(-1.5-2*E)*O+(-0.5+E)*N+1,z=(-1-q)*V+(1.5+q)*O+0.5*N,w=q*V-q*O;for(let D=0;D!==H;++D)Z[D]=F*K[U+D]+R*K[X+D]+z*K[Y+D]+w*K[G+D];return Z}}class bJ extends a6{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=(W-Q)/($-Q),G=1-U;for(let E=0;E!==H;++E)Z[E]=K[X+E]*G+K[Y+E]*U;return Z}}class cW extends a6{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class nW extends a6{interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let N=(W-Q)/($-Q),O=1-N;for(let V=0;V!==H;++V)Z[V]=K[X+V]*O+K[Y+V]*N;return Z}let E=H*2,q=J-1;for(let N=0;N!==H;++N){let O=K[X+N],V=K[Y+N],F=q*E+N*2,R=G[F],z=G[F+1],w=J*E+N*2,D=U[w],C=U[w+1],P=RY(W,Q,R,D,$);Z[N]=j5(P,O,z,C,V)}return Z}}function j5(J,Q,W,$,Z){let K=1-J;return K*K*K*Q+3*K*K*J*W+3*K*J*J*$+J*J*J*Z}function OY(J,Q,W,$,Z){let K=1-J;return 3*K*K*(W-Q)+6*K*J*($-W)+3*J*J*(Z-$)}function RY(J,Q,W,$,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=j5(K,Q,W,$,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=OY(K,Q,W,$,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class H6{constructor(J,Q,W,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=K7(Q,this.TimeBufferType),this.values=K7(W,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,W;if(Q.toJSON!==this.toJSON)W=Q.toJSON(J);else{W={name:J.name,times:K7(J.times,Array),values:K7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)W.interpolation=$;if(e9(J.settings))W.settings={inTangents:K7(J.settings.inTangents,Array),outTangents:K7(J.settings.outTangents,Array)}}return W.type=J.ValueTypeName,W}InterpolantFactoryMethodDiscrete(J){return new cW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new bJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new uW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new nW(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let W="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(W);return w0("KeyframeTrack:",W),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]+=J;if(e9(this.settings))_Z(this.settings.inTangents,J),_Z(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]*=J;if(e9(this.settings))CZ(this.settings.inTangents,J),CZ(this.settings.outTangents,J)}return this}trim(J,Q){let W=this.times,$=W.length,Z=0,K=$-1;while(Z!==$&&W[Z]<J)++Z;while(K!==-1&&W[K]>Q)--K;if(++K,Z!==0||K!==$){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=W.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)j0("KeyframeTrack: Invalid value size in track.",this),J=!1;let W=this.times,$=this.values,Z=W.length;if(Z===0)j0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=W[H];if(typeof Y==="number"&&isNaN(Y)){j0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){j0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if($!==void 0){if(PH($))for(let H=0,Y=$.length;H!==Y;++H){let X=$[H];if(isNaN(X)){j0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),W=this.getValueSize(),$=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!$){let G=H*W,E=G-W,q=G+W;for(let N=0;N!==W;++N){let O=Q[G+N];if(O!==Q[E+N]||O!==Q[q+N]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*W,E=K*W;for(let q=0;q!==W;++q)Q[E+q]=Q[G+q]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*W,Y=K*W,X=0;X!==W;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*W);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,e9(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function _Z(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]+=Q}function CZ(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]*=Q}H6.prototype.ValueTypeName="";H6.prototype.TimeBufferType=Float32Array;H6.prototype.ValueBufferType=Float32Array;H6.prototype.DefaultInterpolation=2301;class F7 extends H6{constructor(J,Q,W){super(J,Q,W)}}F7.prototype.ValueTypeName="bool";F7.prototype.ValueBufferType=Array;F7.prototype.DefaultInterpolation=2300;F7.prototype.InterpolantFactoryMethodLinear=void 0;F7.prototype.InterpolantFactoryMethodSmooth=void 0;class xJ extends H6{constructor(J,Q,W,$){super(J,Q,W,$)}}xJ.prototype.ValueTypeName="color";class O7 extends H6{constructor(J,Q,W,$){super(J,Q,W,$)}}O7.prototype.ValueTypeName="number";class sW extends a6{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=(W-Q)/($-Q),X=J*H;for(let U=X+H;X!==U;X+=4)X8.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class R7 extends H6{constructor(J,Q,W,$){super(J,Q,W,$)}InterpolantFactoryMethodLinear(J){return new sW(this.times,this.values,this.getValueSize(),J)}}R7.prototype.ValueTypeName="quaternion";R7.prototype.InterpolantFactoryMethodSmooth=void 0;class M7 extends H6{constructor(J,Q,W){super(J,Q,W)}}M7.prototype.ValueTypeName="string";M7.prototype.ValueBufferType=Array;M7.prototype.DefaultInterpolation=2300;M7.prototype.InterpolantFactoryMethodLinear=void 0;M7.prototype.InterpolantFactoryMethodSmooth=void 0;class d7 extends H6{constructor(J,Q,W,$){super(J,Q,W,$)}}d7.prototype.ValueTypeName="vector";class O9{constructor(J="",Q=-1,W=[],$=2500){if(this.name=J,this.tracks=W,this.duration=Q,this.blendMode=$,this.uuid=A6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],W=J.tracks,$=1/(J.fps||1);for(let K=0,H=W.length;K!==H;++K)Q.push(LY(W[K]).scale($));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],W=J.tracks,$={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=W.length;Z!==K;++Z)Q.push(H6.toJSON(W[Z]));return $}static CreateFromMorphTargetSequence(J,Q,W,$){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=NY(Y);if(Y=wZ(Y,1,U),X=wZ(X,1,U),!$&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new O7(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/W))}return new this(J,-1,K)}static findByName(J,Q){let W=J;if(!Array.isArray(J)){let $=J;W=$.geometry&&$.geometry.animations||$.animations}for(let $=0;$<W.length;$++)if(W[$].name===Q)return W[$];return null}static CreateClipsFromMorphTargetSequences(J,Q,W){let $={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],E=$[G];if(!E)$[G]=E=[];E.push(X)}}let K=[];for(let H in $)K.push(this.CreateFromMorphTargetSequence(H,$[H],Q,W));return K}resetDuration(){let J=this.tracks,Q=0;for(let W=0,$=J.length;W!==$;++W){let Z=this.tracks[W];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let W=0;W<this.tracks.length;W++)J.push(this.tracks[W].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function MY(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return O7;case"vector":case"vector2":case"vector3":case"vector4":return d7;case"color":return xJ;case"quaternion":return R7;case"bool":case"boolean":return F7;case"string":return M7}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function LY(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=MY(J.type);if(J.times===void 0){let $=[],Z=[];FY(J.keys,$,Z,"value"),J.times=$,J.values=Z}let W;if(Q.parse!==void 0)W=Q.parse(J);else W=new Q(J.name,J.times,J.values,J.interpolation);if(e9(J.settings))W.settings={inTangents:K7(J.settings.inTangents,Float32Array),outTangents:K7(J.settings.outTangents,Float32Array)};return W}var _6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(PZ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(PZ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function PZ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class iW{constructor(J,Q,W){let $=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=W,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if($.onStart!==void 0)$.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,$.onProgress!==void 0)$.onProgress(U,K,H);if(K===H){if(Z=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let q=X[G],N=X[G+1];if(q.global)q.lastIndex=0;if(q.test(U))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var v5=new iW;class r6{constructor(J){if(this.manager=J!==void 0?J:v5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let W=this;return new Promise(function($,Z){W.load(J,$,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}r6.DEFAULT_MATERIAL_NAME="__DEFAULT";var c6={};class y5 extends Error{constructor(J,Q){super(J);this.response=Q}}class k1 extends r6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=_6.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(c6[J]!==void 0){c6[J].push({onLoad:Q,onProgress:W,onError:$});return}c6[J]=[],c6[J].push({onLoad:Q,onProgress:W,onError:$});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)w0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=c6[J],G=X.body.getReader(),E=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),q=E?parseInt(E):0,N=q!==0,O=0,V=new ReadableStream({start(F){R();function R(){G.read().then(({done:z,value:w})=>{if(z)F.close();else{O+=w.byteLength;let D=new ProgressEvent("progress",{lengthComputable:N,loaded:O,total:q});for(let C=0,P=U.length;C<P;C++){let M=U[C];if(M.onProgress)M.onProgress(D)}F.enqueue(w),R()}},(z)=>{F.error(z)})}}});return new Response(V)}else throw new y5(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),E=G&&G[1]?G[1].toLowerCase():void 0,q=new TextDecoder(E);return X.arrayBuffer().then((N)=>q.decode(N))}}}).then((X)=>{_6.add(`file:${J}`,X);let U=c6[J];delete c6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onLoad)q.onLoad(X)}}).catch((X)=>{let U=c6[J];if(U===void 0)throw this.manager.itemError(J),X;delete c6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onError)q.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var U9=new WeakMap;class oW extends r6{constructor(J){super(J)}load(J,Q,W,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=_6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=U9.get(K);if(G===void 0)G=[],U9.set(K,G);G.push({onLoad:Q,onError:$})}return K}let H=N9("img");function Y(){if(U(),Q)Q(this);let G=U9.get(this)||[];for(let E=0;E<G.length;E++){let q=G[E];if(q.onLoad)q.onLoad(this)}U9.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),$)$(G);_6.remove(`image:${J}`);let E=U9.get(this)||[];for(let q=0;q<E.length;q++){let N=E[q];if(N.onError)N.onError(G)}U9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return _6.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class gJ extends r6{constructor(J){super(J)}load(J,Q,W,$){let Z=new G8,K=new oW(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},W,$),Z}}class A9 extends W8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new P0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class pJ extends A9{constructor(J,Q,W){super(J,W);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(W8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new P0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var IQ=new v0,IZ=new v,AZ=new v;class V1{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new S0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new v0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new y7,this._frameExtents=new S0(1,1),this._viewportCount=1,this._viewports=[new J8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;IZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(IZ),AZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(AZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,W,$){IQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(IQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=$?$.z/Z.x:1,H=$?$.w/Z.y:1,Y=$?$.x/Z.x:0,X=$?$.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(IQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var YJ=new v,XJ=new X8,z6=new v;class lJ extends W8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new v0,this.projectionMatrix=new v0,this.projectionMatrixInverse=new v0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(YJ,XJ,z6),z6.x===1&&z6.y===1&&z6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(YJ,XJ,z6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,W=!1){if(super.updateWorldMatrix(J,Q,W),this.matrixWorld.decompose(YJ,XJ,z6),z6.x===1&&z6.y===1&&z6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(YJ,XJ,z6.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Z7=new v,TZ=new S0,SZ=new S0;class _8 extends lJ{constructor(J=50,Q=1,W=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=W,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=v7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(J1*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return v7*2*Math.atan(Math.tan(J1*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,W){Z7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Z7.x,Z7.y).multiplyScalar(-J/Z7.z),Z7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),W.set(Z7.x,Z7.y).multiplyScalar(-J/Z7.z)}getViewSize(J,Q){return this.getViewBounds(J,TZ,SZ),Q.subVectors(SZ,TZ)}setViewOffset(J,Q,W,$,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(J1*0.5*this.fov)/this.zoom,W=2*Q,$=this.aspect*W,Z=-0.5*$,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*$/Y,Q-=K.offsetY*W/X,$*=K.width/Y,W*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+$,Q,Q-W,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class h5 extends V1{constructor(){super(new _8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,W=v7*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if(W!==Q.fov||$!==Q.aspect||Z!==Q.far)Q.fov=W,Q.aspect=$,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class mJ extends A9{constructor(J,Q,W=0,$=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(W8.DEFAULT_UP),this.updateMatrix(),this.target=new W8,this.distance=W,this.angle=$,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new h5}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class f5 extends V1{constructor(){super(new _8(90,1,0.5,500));this.isPointLightShadow=!0}}class T9 extends A9{constructor(J,Q,W=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=W,this.decay=$,this.shadow=new f5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class S9 extends lJ{constructor(J=-1,Q=1,W=1,$=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=W,this.bottom=$,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,W,$,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),W=(this.right+this.left)/2,$=(this.top+this.bottom)/2,Z=W-J,K=W+J,H=$+Q,Y=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class b5 extends V1{constructor(){super(new S9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class j9 extends A9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(W8.DEFAULT_UP),this.updateMatrix(),this.target=new W8,this.shadow=new b5}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class L7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var AQ=new WeakMap;class dJ extends r6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")w0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")w0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=_6.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(AQ.has(K)===!0){if($)$(AQ.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(_6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if($)$(X);AQ.set(Y,X),_6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});_6.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var G9=-90,E9=1;class D1 extends W8{constructor(J,Q,W){super();this.type="CubeCamera",this.renderTarget=W,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new _8(G9,E9,J,Q);$.layers=this.layers,this.add($);let Z=new _8(G9,E9,J,Q);Z.layers=this.layers,this.add(Z);let K=new _8(G9,E9,J,Q);K.layers=this.layers,this.add(K);let H=new _8(G9,E9,J,Q);H.layers=this.layers,this.add(H);let Y=new _8(G9,E9,J,Q);Y.layers=this.layers,this.add(Y);let X=new _8(G9,E9,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[W,$,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)W.up.set(0,1,0),W.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)W.up.set(0,-1,0),W.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:W,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let O=W.texture.mipmapsAutoUpdate;W.texture.mipmapsAutoUpdate=!1;let V=!1;if(J.isWebGLRenderer===!0)V=J.state.buffers.depth.getReversed();else V=J.reversedDepthBuffer;if(J.setRenderTarget(W,0,$),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(W,1,$),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(W,2,$),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(W,3,$),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(W,4,$),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),W.texture.mipmapsAutoUpdate=O,J.setRenderTarget(W,5,$),V&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,E,q),J.xr.enabled=N,W.texture.needsPMREMUpdate=!0}}class aW extends _8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class rW{constructor(J,Q,W){this.binding=J,this.valueSize=W;let $,Z,K;switch(Q){case"quaternion":$=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(W*6),this._workIndex=5;break;case"string":case"bool":$=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array(W*5);break;default:$=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(W*5)}this._mixBufferRegion=$,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let W=this.buffer,$=this.valueSize,Z=J*$+$,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==$;++H)W[Z+H]=W[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion(W,Z,0,H,$)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,W=this.valueSize,$=W*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,$,0,J,W),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,W=this.buffer,$=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion(W,$,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive(W,$,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if(W[Y]!==W[Y+Q]){H.setValue(W,$);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,W=this.valueSize,$=W*this._origIndex;J.getValue(Q,$);for(let Z=W,K=$;Z!==K;++Z)Q[Z]=Q[$+Z%W];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let W=J;W<Q;W++)this.buffer[W]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let W=0;W<this.valueSize;W++)this.buffer[Q+W]=this.buffer[J+W]}_select(J,Q,W,$,Z){if($>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[W+K]}_slerp(J,Q,W,$){X8.slerpFlat(J,Q,J,Q,J,W,$)}_slerpAdditive(J,Q,W,$,Z){let K=this._workIndex*Z;X8.multiplyQuaternionsFlat(J,K,J,Q,J,W),X8.slerpFlat(J,Q,J,Q,J,K,$)}_lerp(J,Q,W,$,Z){let K=1-$;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[W+H]*$}}_lerpAdditive(J,Q,W,$,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[W+K]*$}}}var tW="\\[\\]\\.:\\/",kY=new RegExp("["+tW+"]","g"),eW="[^"+tW+"]",VY="[^"+tW.replace("\\.","")+"]",DY=/((?:WC+[\/:])*)/.source.replace("WC",eW),BY=/(WCOD+)?/.source.replace("WCOD",VY),zY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eW),wY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eW),_Y=new RegExp("^"+DY+BY+zY+wY+"$"),CY=["material","materials","bones","map"];class x5{constructor(J,Q,W){let $=W||i0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let W=this._targetGroup.nCachedObjects_,$=this._bindings[W];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let W=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=W.length;$!==Z;++$)W[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].unbind()}}class i0{constructor(J,Q,W){this.path=Q,this.parsedPath=W||i0.parseTrackName(Q),this.node=i0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,W){if(!(J&&J.isAnimationObjectGroup))return new i0(J,Q,W);else return new i0.Composite(J,Q,W)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(kY,"")}static parseTrackName(J){let Q=_Y.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let W={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=W.nodeName&&W.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let Z=W.nodeName.substring($+1);if(CY.indexOf(Z)!==-1)W.nodeName=W.nodeName.substring(0,$),W.objectName=Z}if(W.propertyName===null||W.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return W}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let W=J.skeleton.getBoneByName(Q);if(W!==void 0)return W}if(J.children){let W=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=W(H.children);if(Y)return Y}return null},$=W(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)J[Q++]=W[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,W=Q.objectName,$=Q.propertyName,Z=Q.propertyIndex;if(!J)J=i0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){w0("PropertyBinding: No target node found for track: "+this.path+".");return}if(W){let X=Q.objectIndex;switch(W){case"materials":if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){j0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){j0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){j0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){j0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[W]===void 0){j0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[W]}if(X!==void 0){if(J[X]===void 0){j0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[$];if(K===void 0){let X=Q.nodeName;j0("PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){j0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=$;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}i0.Composite=x5;i0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};i0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};i0.prototype.GetterByBindingType=[i0.prototype._getValue_direct,i0.prototype._getValue_array,i0.prototype._getValue_arrayElement,i0.prototype._getValue_toArray];i0.prototype.SetterByBindingTypeAndVersioning=[[i0.prototype._setValue_direct,i0.prototype._setValue_direct_setNeedsUpdate,i0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_array,i0.prototype._setValue_array_setNeedsUpdate,i0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_arrayElement,i0.prototype._setValue_arrayElement_setNeedsUpdate,i0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_fromArray,i0.prototype._setValue_fromArray_setNeedsUpdate,i0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class J${constructor(J,Q,W=null,$=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=W,this.blendMode=$;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,W=!1){if(J.fadeOut(Q),this.fadeIn(Q),W===!0){let $=this._clip.duration,Z=J._clip.duration,K=Z/$,H=$/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,W=!1){return J.crossFadeFrom(this,Q,W)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,W){let $=this._mixer,Z=$.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=$._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+W,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,W,$){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*W;if(Y<0||W===0)Q=0;else this._startTime=null,Q=W*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulate($,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let W=this._weightInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(this.stopFading(),$===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let W=this._timeScaleInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,W=this.loop,$=this.time+J,Z=this._loopCount,K=W===2202;if(J===0){if(Z===-1)return $;return K&&(Z&1)===1?Q-$:$}if(W===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if($>=Q)$=Q;else if($<0)$=0;else{this.time=$;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if($>=Q||$<0){let H=Math.floor($/Q);$-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;$=J>0?Q:0,this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=$,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=$;if(K&&(Z&1)===1)return Q-$}return $}_setEndings(J,Q,W){let $=this._interpolantSettings;if(W)$.endingStart=2401,$.endingEnd=2401;else{if(J)$.endingStart=this.zeroSlopeAtStart?2401:2400;else $.endingStart=2402;if(Q)$.endingEnd=this.zeroSlopeAtEnd?2401:2400;else $.endingEnd=2402}}_scheduleFading(J,Q,W){let $=this._mixer,Z=$.time,K=this._weightInterpolant;if(K===null)K=$._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=W,this}}var PY=new Float32Array(1);class uJ extends I6{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let W=J._localRoot||this._root,$=J._clip.tracks,Z=$.length,K=J._propertyBindings,H=J._interpolants,Y=W.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let E=$[G],q=E.name,N=U[q];if(N!==void 0)++N.referenceCount,K[G]=N;else{if(N=K[G],N!==void 0){if(N._cacheIndex===null)++N.referenceCount,this._addInactiveBinding(N,Y,q);continue}let O=Q&&Q._propertyBindings[G].binding.parsedPath;N=new rW(i0.create(W,q,O),E.ValueTypeName,E.getValueSize()),++N.referenceCount,this._addInactiveBinding(N,Y,q),K[G]=N}H[G].resultBuffer=N.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let W=(J._localRoot||this._root).uuid,$=J._clip.uuid,Z=this._actionsByClip[$];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,$,W)}let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,W){let $=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=$.length,$.push(J),K.actionByRoot[W]=J}_removeInactiveAction(J){let Q=this._actions,W=Q[Q.length-1],$=J._cacheIndex;W._cacheIndex=$,Q[$]=W,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,E=(J._localRoot||this._root).uuid;if(delete G[E],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,W=J._cacheIndex,$=this._nActiveActions++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackAction(J){let Q=this._actions,W=J._cacheIndex,$=--this._nActiveActions,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_addInactiveBinding(J,Q,W){let $=this._bindingsByRootAndName,Z=this._bindings,K=$[Q];if(K===void 0)K={},$[Q]=K;K[W]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,W=J.binding,$=W.rootNode.uuid,Z=W.path,K=this._bindingsByRootAndName,H=K[$],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[$]}_lendBinding(J){let Q=this._bindings,W=J._cacheIndex,$=this._nActiveBindings++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackBinding(J){let Q=this._bindings,W=J._cacheIndex,$=--this._nActiveBindings,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,W=J[Q];if(W===void 0)W=new bJ(new Float32Array(2),new Float32Array(2),1,PY),W.__cacheIndex=Q,J[Q]=W;return W}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,W=J.__cacheIndex,$=--this._nActiveControlInterpolants,Z=Q[$];J.__cacheIndex=$,Q[$]=J,Z.__cacheIndex=W,Q[W]=Z}clipAction(J,Q,W){let $=Q||this._root,Z=$.uuid,K=typeof J==="string"?O9.findByName($,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if(W===void 0)if(K!==null)W=K.blendMode;else W=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===W)return G;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new J$(this,K,Q,W);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let W=Q||this._root,$=W.uuid,Z=typeof J==="string"?O9.findByName(W,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[$]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let W=Q-1;W>=0;--W)J[W].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,W=this._nActiveActions,$=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==W;++X)Q[X]._update($,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,W=J.uuid,$=this._actionsByClip,Z=$[W];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete $[W]}}uncacheRoot(J){let Q=J.uuid,W=this._actionsByClip;for(let K in W){let H=W[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let $=this._bindingsByRootAndName,Z=$[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let W=this.existingAction(J,Q);if(W!==null)this._deactivateAction(W),this._removeInactiveAction(W)}}class g5{static{this.prototype.isMatrix2=!0}constructor(J,Q,W,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,W,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let W=0;W<4;W++)this.elements[W]=J[W+Q];return this}set(J,Q,W,$){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=W,Z[3]=$,this}}function Q$(J,Q,W,$){let Z=IY($);switch(W){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${W} format.`)}function IY(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)w0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function YK(){let J=null,Q=!1,W=null,$=null;function Z(K,H){$=J.requestAnimationFrame(Z),W(K,H)}return{start:function(){if(Q===!0)return;if(W===null)return;if(J===null)return;$=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(K){W=K},setContext:function(K){J=K}}}function AY(J){let Q=new WeakMap;function W(Y,X){let{array:U,usage:G}=Y,E=U.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,U,G),Y.onUploadCallback();let N;if(U instanceof Float32Array)N=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)N=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)N=J.HALF_FLOAT;else N=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)N=J.SHORT;else if(U instanceof Uint32Array)N=J.UNSIGNED_INT;else if(U instanceof Int32Array)N=J.INT;else if(U instanceof Int8Array)N=J.BYTE;else if(U instanceof Uint8Array)N=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)N=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:N,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:E}}function $(Y,X,U){let{array:G,updateRanges:E}=X;if(J.bindBuffer(U,Y),E.length===0)J.bufferSubData(U,0,G);else{E.sort((N,O)=>N.start-O.start);let q=0;for(let N=1;N<E.length;N++){let O=E[q],V=E[N];if(V.start<=O.start+O.count+1)O.count=Math.max(O.count,V.start+V.count-O.start);else++q,E[q]=V}E.length=q+1;for(let N=0,O=E.length;N<O;N++){let V=E[N];J.bufferSubData(U,V.start*G.BYTES_PER_ELEMENT,G,V.start,V.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,W(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var TY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,SY=`#ifdef USE_ALPHAHASH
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
#endif`,jY=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fY=`#ifdef USE_AOMAP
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
#endif`,bY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xY=`#ifdef USE_BATCHING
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
#endif`,gY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dY=`#ifdef USE_IRIDESCENCE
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
#endif`,uY=`#ifdef USE_BUMPMAP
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
#endif`,cY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eY=`#define PI 3.141592653589793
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
} // validated`,JX=`vec3 transformedNormal = objectNormal;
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
#endif`,QX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$X=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KX="gl_FragColor = linearToOutputTexel( gl_FragColor );",HX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YX=`#ifdef USE_ENVMAP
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
#endif`,XX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UX=`#ifdef USE_ENVMAP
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
#endif`,GX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,EX=`#ifdef USE_ENVMAP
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
#endif`,qX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RX=`#ifdef USE_GRADIENTMAP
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
}`,MX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VX=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,DX=`#ifdef USE_ENVMAP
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
#endif`,BX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_X=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CX=`PhysicalMaterial material;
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
#endif`,PX=`uniform sampler2D dfgLUT;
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
}`,IX=`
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
#endif`,AX=`#if defined( RE_IndirectDiffuse )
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
#endif`,TX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SX=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gX=`#if defined( USE_POINTS_UV )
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
#endif`,pX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dX=`#if defined( USE_MORPHCOLORS )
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
#endif`,uX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cX=`#ifdef USE_MORPHTARGETS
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
#endif`,nX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tX=`#ifdef USE_NORMALMAP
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
#endif`,eX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$U=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FU=`float getShadowMask() {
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
}`,OU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RU=`#ifdef USE_SKINNING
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
#endif`,MU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LU=`#ifdef USE_SKINNING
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
#endif`,kU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zU=`#ifdef USE_TRANSMISSION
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
#endif`,wU=`#ifdef USE_TRANSMISSION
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
#endif`,_U=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TU=`uniform sampler2D t2D;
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
}`,SU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jU=`uniform float backgroundBlurriness;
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
}`,vU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hU=`#include <common>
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
}`,fU=`#if DEPTH_PACKING == 3200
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
}`,bU=`#define DISTANCE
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
}`,xU=`#define DISTANCE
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
}`,gU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lU=`uniform float scale;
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
}`,mU=`uniform vec3 diffuse;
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
}`,dU=`#include <common>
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
}`,uU=`uniform vec3 diffuse;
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
}`,cU=`#define LAMBERT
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
}`,nU=`#define LAMBERT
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
}`,sU=`#define MATCAP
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
}`,iU=`#define MATCAP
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
}`,oU=`#define NORMAL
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
}`,aU=`#define NORMAL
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
}`,rU=`#define PHONG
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
}`,tU=`#define PHONG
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
}`,eU=`#define STANDARD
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
}`,JG=`#define STANDARD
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
}`,QG=`#define TOON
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
}`,WG=`#define TOON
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
}`,$G=`uniform float size;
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
}`,ZG=`uniform vec3 diffuse;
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
}`,KG=`#include <common>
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
}`,HG=`uniform vec3 color;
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
}`,YG=`uniform float rotation;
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
}`,XG=`uniform vec3 diffuse;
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
}`,g0={alphahash_fragment:TY,alphahash_pars_fragment:SY,alphamap_fragment:jY,alphamap_pars_fragment:vY,alphatest_fragment:yY,alphatest_pars_fragment:hY,aomap_fragment:fY,aomap_pars_fragment:bY,batching_pars_vertex:xY,batching_vertex:gY,begin_vertex:pY,beginnormal_vertex:lY,bsdfs:mY,iridescence_fragment:dY,bumpmap_pars_fragment:uY,clipping_planes_fragment:cY,clipping_planes_pars_fragment:nY,clipping_planes_pars_vertex:sY,clipping_planes_vertex:iY,color_fragment:oY,color_pars_fragment:aY,color_pars_vertex:rY,color_vertex:tY,common:eY,defaultnormal_vertex:JX,displacementmap_pars_vertex:QX,displacementmap_vertex:WX,emissivemap_fragment:$X,emissivemap_pars_fragment:ZX,colorspace_fragment:KX,colorspace_pars_fragment:HX,envmap_fragment:YX,envmap_common_pars_fragment:XX,envmap_pars_fragment:UX,envmap_pars_vertex:GX,envmap_physical_pars_fragment:DX,envmap_vertex:EX,fog_vertex:qX,fog_pars_vertex:NX,fog_fragment:FX,fog_pars_fragment:OX,gradientmap_pars_fragment:RX,lightmap_pars_fragment:MX,lights_lambert_fragment:LX,lights_lambert_pars_fragment:kX,lights_pars_begin:VX,lights_toon_fragment:BX,lights_toon_pars_fragment:zX,lights_phong_fragment:wX,lights_phong_pars_fragment:_X,lights_physical_fragment:CX,lights_physical_pars_fragment:PX,lights_fragment_begin:IX,lights_fragment_maps:AX,lights_fragment_end:TX,lightprobes_pars_fragment:SX,logdepthbuf_fragment:jX,logdepthbuf_pars_fragment:vX,logdepthbuf_pars_vertex:yX,logdepthbuf_vertex:hX,map_fragment:fX,map_pars_fragment:bX,map_particle_fragment:xX,map_particle_pars_fragment:gX,metalnessmap_fragment:pX,metalnessmap_pars_fragment:lX,morphinstance_vertex:mX,morphcolor_vertex:dX,morphnormal_vertex:uX,morphtarget_pars_vertex:cX,morphtarget_vertex:nX,normal_fragment_begin:sX,normal_fragment_maps:iX,normal_pars_fragment:oX,normal_pars_vertex:aX,normal_vertex:rX,normalmap_pars_fragment:tX,clearcoat_normal_fragment_begin:eX,clearcoat_normal_fragment_maps:JU,clearcoat_pars_fragment:QU,iridescence_pars_fragment:WU,opaque_fragment:$U,packing:ZU,premultiplied_alpha_fragment:KU,project_vertex:HU,dithering_fragment:YU,dithering_pars_fragment:XU,roughnessmap_fragment:UU,roughnessmap_pars_fragment:GU,shadowmap_pars_fragment:EU,shadowmap_pars_vertex:qU,shadowmap_vertex:NU,shadowmask_pars_fragment:FU,skinbase_vertex:OU,skinning_pars_vertex:RU,skinning_vertex:MU,skinnormal_vertex:LU,specularmap_fragment:kU,specularmap_pars_fragment:VU,tonemapping_fragment:DU,tonemapping_pars_fragment:BU,transmission_fragment:zU,transmission_pars_fragment:wU,uv_pars_fragment:_U,uv_pars_vertex:CU,uv_vertex:PU,worldpos_vertex:IU,background_vert:AU,background_frag:TU,backgroundCube_vert:SU,backgroundCube_frag:jU,cube_vert:vU,cube_frag:yU,depth_vert:hU,depth_frag:fU,distance_vert:bU,distance_frag:xU,equirect_vert:gU,equirect_frag:pU,linedashed_vert:lU,linedashed_frag:mU,meshbasic_vert:dU,meshbasic_frag:uU,meshlambert_vert:cU,meshlambert_frag:nU,meshmatcap_vert:sU,meshmatcap_frag:iU,meshnormal_vert:oU,meshnormal_frag:aU,meshphong_vert:rU,meshphong_frag:tU,meshphysical_vert:eU,meshphysical_frag:JG,meshtoon_vert:QG,meshtoon_frag:WG,points_vert:$G,points_frag:ZG,shadow_vert:KG,shadow_frag:HG,sprite_vert:YG,sprite_frag:XG},q0={common:{diffuse:{value:new P0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new y0}},envmap:{envMap:{value:null},envMapRotation:{value:new y0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new y0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new y0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new y0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new y0},normalScale:{value:new S0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new y0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new y0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new y0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new y0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new P0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new P0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0},uvTransform:{value:new y0}},sprite:{diffuse:{value:new P0(16777215)},opacity:{value:1},center:{value:new S0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}}},j6={basic:{uniforms:x8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.fog]),vertexShader:g0.meshbasic_vert,fragmentShader:g0.meshbasic_frag},lambert:{uniforms:x8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new P0(0)},envMapIntensity:{value:1}}]),vertexShader:g0.meshlambert_vert,fragmentShader:g0.meshlambert_frag},phong:{uniforms:x8([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new P0(0)},specular:{value:new P0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:g0.meshphong_vert,fragmentShader:g0.meshphong_frag},standard:{uniforms:x8([q0.common,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.roughnessmap,q0.metalnessmap,q0.fog,q0.lights,{emissive:{value:new P0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:g0.meshphysical_vert,fragmentShader:g0.meshphysical_frag},toon:{uniforms:x8([q0.common,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.gradientmap,q0.fog,q0.lights,{emissive:{value:new P0(0)}}]),vertexShader:g0.meshtoon_vert,fragmentShader:g0.meshtoon_frag},matcap:{uniforms:x8([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,{matcap:{value:null}}]),vertexShader:g0.meshmatcap_vert,fragmentShader:g0.meshmatcap_frag},points:{uniforms:x8([q0.points,q0.fog]),vertexShader:g0.points_vert,fragmentShader:g0.points_frag},dashed:{uniforms:x8([q0.common,q0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:g0.linedashed_vert,fragmentShader:g0.linedashed_frag},depth:{uniforms:x8([q0.common,q0.displacementmap]),vertexShader:g0.depth_vert,fragmentShader:g0.depth_frag},normal:{uniforms:x8([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,{opacity:{value:1}}]),vertexShader:g0.meshnormal_vert,fragmentShader:g0.meshnormal_frag},sprite:{uniforms:x8([q0.sprite,q0.fog]),vertexShader:g0.sprite_vert,fragmentShader:g0.sprite_frag},background:{uniforms:{uvTransform:{value:new y0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:g0.background_vert,fragmentShader:g0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new y0}},vertexShader:g0.backgroundCube_vert,fragmentShader:g0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:g0.cube_vert,fragmentShader:g0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:g0.equirect_vert,fragmentShader:g0.equirect_frag},distance:{uniforms:x8([q0.common,q0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:g0.distance_vert,fragmentShader:g0.distance_frag},shadow:{uniforms:x8([q0.lights,q0.fog,{color:{value:new P0(0)},opacity:{value:1}}]),vertexShader:g0.shadow_vert,fragmentShader:g0.shadow_frag}};j6.physical={uniforms:x8([j6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new y0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new y0},clearcoatNormalScale:{value:new S0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new y0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new y0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new y0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new y0},sheen:{value:0},sheenColor:{value:new P0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new y0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new y0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new y0},transmissionSamplerSize:{value:new S0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new y0},attenuationDistance:{value:0},attenuationColor:{value:new P0(0)},specularColor:{value:new P0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new y0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new y0},anisotropyVector:{value:new S0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new y0}}]),vertexShader:g0.meshphysical_vert,fragmentShader:g0.meshphysical_frag};var cJ={r:0,b:0,g:0},UG=new v0,XK=new y0;XK.set(-1,0,0,0,1,0,0,0,1);function GG(J,Q,W,$,Z,K){let H=new P0(0),Y=Z===!0?0:1,X,U,G=null,E=0,q=null;function N(z){let w=z.isScene===!0?z.background:null;if(w&&w.isTexture){let D=z.backgroundBlurriness>0;w=Q.get(w,D)}return w}function O(z){let w=!1,D=N(z);if(D===null)F(H,Y);else if(D&&D.isColor)F(D,1),w=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(C==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||w)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(z,w){let D=N(w);if(D&&D.isCubeTexture){if(U===void 0)U=new C8(new q7(1,1,1),new E6({name:"BackgroundCubeMaterial",uniforms:m7(j6.backgroundCube.uniforms),vertexShader:j6.backgroundCube.vertexShader,fragmentShader:j6.backgroundCube.fragmentShader,side:f8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(C,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(U);if(U.material.uniforms.envMap.value=D,U.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(UG.makeRotationFromEuler(w.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(XK);if(U.material.toneMapped=p0.getTransfer(D.colorSpace)!==$8,G!==D||E!==D.version||q!==J.toneMapping)U.material.needsUpdate=!0,G=D,E=D.version,q=J.toneMapping;U.layers.enableAll(),z.unshift(U,U.geometry,U.material,0,0,null)}else if(D&&D.isTexture){if(X===void 0)X=new C8(new o6(2,2),new E6({name:"BackgroundMaterial",uniforms:m7(j6.background.uniforms),vertexShader:j6.background.vertexShader,fragmentShader:j6.background.fragmentShader,side:X7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(X);if(X.material.uniforms.t2D.value=D,X.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,X.material.toneMapped=p0.getTransfer(D.colorSpace)!==$8,D.matrixAutoUpdate===!0)D.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(D.matrix),G!==D||E!==D.version||q!==J.toneMapping)X.material.needsUpdate=!0,G=D,E=D.version,q=J.toneMapping;X.layers.enableAll(),z.unshift(X,X.geometry,X.material,0,0,null)}}function F(z,w){z.getRGB(cJ,pW(J)),W.buffers.color.setClear(cJ.r,cJ.g,cJ.b,w,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(z,w=1){H.set(z),Y=w,F(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(z){Y=z,F(H,Y)},render:O,addToRenderList:V,dispose:R}}function EG(J,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},Z=q(null),K=Z,H=!1;function Y(S,g,o,I,c){let a=!1,x=E(S,I,o,g);if(K!==x)K=x,U(K.object);if(a=N(S,I,o,c),a)O(S,I,o,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,D(S,g,o,I),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function E(S,g,o,I){let c=I.wireframe===!0,a=$[g.id];if(a===void 0)a={},$[g.id]=a;let x=S.isInstancedMesh===!0?S.id:0,K0=a[x];if(K0===void 0)K0={},a[x]=K0;let u=K0[o.id];if(u===void 0)u={},K0[o.id]=u;let t=u[c];if(t===void 0)t=q(X()),u[c]=t;return t}function q(S){let g=[],o=[],I=[];for(let c=0;c<W;c++)g[c]=0,o[c]=0,I[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:o,attributeDivisors:I,object:S,attributes:{},index:null}}function N(S,g,o,I){let c=K.attributes,a=g.attributes,x=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let W0=c[u],D0=a[u];if(D0===void 0){if(u==="instanceMatrix"&&S.instanceMatrix)D0=S.instanceMatrix;if(u==="instanceColor"&&S.instanceColor)D0=S.instanceColor}if(W0===void 0)return!0;if(W0.attribute!==D0)return!0;if(D0&&W0.data!==D0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==I)return!0;return!1}function O(S,g,o,I){let c={},a=g.attributes,x=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let W0=a[u];if(W0===void 0){if(u==="instanceMatrix"&&S.instanceMatrix)W0=S.instanceMatrix;if(u==="instanceColor"&&S.instanceColor)W0=S.instanceColor}let D0={};if(D0.attribute=W0,W0&&W0.data)D0.data=W0.data;c[u]=D0,x++}K.attributes=c,K.attributesNum=x,K.index=I}function V(){let S=K.newAttributes;for(let g=0,o=S.length;g<o;g++)S[g]=0}function F(S){R(S,0)}function R(S,g){let{newAttributes:o,enabledAttributes:I,attributeDivisors:c}=K;if(o[S]=1,I[S]===0)J.enableVertexAttribArray(S),I[S]=1;if(c[S]!==g)J.vertexAttribDivisor(S,g),c[S]=g}function z(){let{newAttributes:S,enabledAttributes:g}=K;for(let o=0,I=g.length;o<I;o++)if(g[o]!==S[o])J.disableVertexAttribArray(o),g[o]=0}function w(S,g,o,I,c,a,x){if(x===!0)J.vertexAttribIPointer(S,g,o,c,a);else J.vertexAttribPointer(S,g,o,I,c,a)}function D(S,g,o,I){V();let c=I.attributes,a=o.getAttributes(),x=g.defaultAttributeValues;for(let K0 in a){let u=a[K0];if(u.location>=0){let t=c[K0];if(t===void 0){if(K0==="instanceMatrix"&&S.instanceMatrix)t=S.instanceMatrix;if(K0==="instanceColor"&&S.instanceColor)t=S.instanceColor}if(t!==void 0){let{normalized:W0,itemSize:D0}=t,i=Q.get(t);if(i===void 0)continue;let{buffer:Q0,type:k0,bytesPerElement:I0}=i,A0=k0===J.INT||k0===J.UNSIGNED_INT||t.gpuType===mQ;if(t.isInterleavedBufferAttribute){let V0=t.data,a0=V0.isInterleavedBuffer===!0?V0.stride:V0.itemSize,m0=t.offset;if(V0.isInstancedInterleavedBuffer||V0.isInstancedBufferAttribute){for(let b0=0;b0<u.locationSize;b0++)R(u.location+b0,V0.meshPerAttribute);if(S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=V0.meshPerAttribute*V0.count}else for(let b0=0;b0<u.locationSize;b0++)F(u.location+b0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let b0=0;b0<u.locationSize;b0++)w(u.location+b0,D0/u.locationSize,k0,W0,a0*I0,(m0+D0/u.locationSize*b0)*I0,A0)}else{if(t.isInstancedBufferAttribute){for(let V0=0;V0<u.locationSize;V0++)R(u.location+V0,t.meshPerAttribute);if(S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=t.meshPerAttribute*t.count}else for(let V0=0;V0<u.locationSize;V0++)F(u.location+V0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let V0=0;V0<u.locationSize;V0++)w(u.location+V0,D0/u.locationSize,k0,W0,D0*I0,D0/u.locationSize*V0*I0,A0)}}else if(x!==void 0){let W0=x[K0];if(W0!==void 0)switch(W0.length){case 2:J.vertexAttrib2fv(u.location,W0);break;case 3:J.vertexAttrib3fv(u.location,W0);break;case 4:J.vertexAttrib4fv(u.location,W0);break;default:J.vertexAttrib1fv(u.location,W0)}}}}z()}function C(){j();for(let S in $){let g=$[S];for(let o in g){let I=g[o];for(let c in I){let a=I[c];for(let x in a)G(a[x].object),delete a[x];delete I[c]}}delete $[S]}}function P(S){if($[S.id]===void 0)return;let g=$[S.id];for(let o in g){let I=g[o];for(let c in I){let a=I[c];for(let x in a)G(a[x].object),delete a[x];delete I[c]}}delete $[S.id]}function M(S){for(let g in $){let o=$[g];for(let I in o){let c=o[I];if(c[S.id]===void 0)continue;let a=c[S.id];for(let x in a)G(a[x].object),delete a[x];delete c[S.id]}}}function B(S){for(let g in $){let o=$[g],I=S.isInstancedMesh===!0?S.id:0,c=o[I];if(c===void 0)continue;for(let a in c){let x=c[a];for(let K0 in x)G(x[K0].object),delete x[K0];delete c[a]}if(delete o[I],Object.keys(o).length===0)delete $[g]}}function j(){if(p(),H=!0,K===Z)return;K=Z,U(K.object)}function p(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:j,resetDefaultState:p,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:B,releaseStatesOfProgram:M,initAttributes:V,enableAttribute:F,disableUnusedAttributes:z}}function qG(J,Q,W){let $;function Z(X){$=X}function K(X,U){J.drawArrays($,X,U),W.update(U,$,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced($,X,U,G),W.update(U,$,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,X,0,U,0,G);let q=0;for(let N=0;N<G;N++)q+=U[N];W.update(q,$,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function NG(J,Q,W,$){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let M=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(M){if(M!==i6&&$.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(M){let B=M===P6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(M!==B6&&M!==s6&&!B&&$.convert(M)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(M){if(M==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";M="mediump"}if(M==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=W.precision!==void 0?W.precision:"highp",G=X(U);if(G!==U)w0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=W.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),q=W.logarithmicDepthBuffer===!0&&E===!1;if(W.reversedDepthBuffer===!0&&E===!1)w0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(W.logarithmicDepthBuffer===!0&&E===!0)w0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),w=J.getParameter(J.MAX_VARYING_VECTORS),D=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:q,reversedDepthBuffer:E,maxTextures:N,maxVertexTextures:O,maxTextureSize:V,maxCubemapSize:F,maxAttributes:R,maxVertexUniforms:z,maxVaryings:w,maxFragmentUniforms:D,maxSamples:C,samples:P}}function FG(J){let Q=this,W=null,$=0,Z=!1,K=!1,H=new w6,Y=new y0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,q){let N=E.length!==0||q||$!==0||Z;return Z=q,$=E.length,N},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,q){W=G(E,q,0)},this.setState=function(E,q,N){let{clippingPlanes:O,clipIntersection:V,clipShadows:F}=E,R=J.get(E);if(!Z||O===null||O.length===0||K&&!F)if(K)G(null);else U();else{let z=K?0:$,w=z*4,D=R.clippingState||null;X.value=D,D=G(O,q,w,N);for(let C=0;C!==w;++C)D[C]=W[C];R.clippingState=D,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==W)X.value=W,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function G(E,q,N,O){let V=E!==null?E.length:0,F=null;if(V!==0){if(F=X.value,O!==!0||F===null){let R=N+V*4,z=q.matrixWorldInverse;if(Y.getNormalMatrix(z),F===null||F.length<R)F=new Float32Array(R);for(let w=0,D=N;w!==V;++w,D+=4)H.copy(E[w]).applyMatrix4(z,Y),H.normal.toArray(F,D),F[D+3]=H.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,F}}class iJ extends U6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let W={width:J,height:J,depth:1},$=[W,W,W,W,W,W];this.texture=new yJ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let W={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new q7(5,5,5),Z=new E6({name:"CubemapFromEquirect",uniforms:m7(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,side:f8,blending:f7});Z.uniforms.tEquirect.value=Q;let K=new C8($,Z),H=Q.minFilter;if(Q.minFilter===D6)Q.minFilter=b8;return new D1(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,W=!0,$=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,W,$);J.setRenderTarget(Z)}}var p5=256,OG=3,RG=20,UK=256,GK=16,MG=3,LG=new v,kG=new P0;class sJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new D1(1,10,null),this._boxMesh=new C8(new q7(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,W=0.1,$=100,Z={}){let{size:K=256,position:H=LG}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:q,autoClearStencil:N}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor(kG);let V=new D1(W,$,U);if(V.position.copy(H),V.update(Y,J),Y.autoClear=G,Y.autoClearColor=E,Y.autoClearDepth=q,Y.autoClearStencil=N,J.background=O,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=d5(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=m5(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(p5,yW(J))}_fromTexture(J,Q){if(J.mapping===K1||J.mapping===L9)this._setSize(J.image.length===0?p5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let W=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(W),W}_allocateTarget(){let J=this._cubeSize,Q=l5(J,!1,!1),W=Math.log2(J)-OG;for(let $=0;$<=W;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,W=this._sourceTarget;if(W===null||W.width!==Q||J&&W.depthBuffer===!1){if(W!==null)W.dispose();this._sourceTarget=l5(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,W){let $=this._boxMesh,Z=this._cubeCamera;$.material=W,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===K1||J.mapping===L9){if(this._cubemapMaterial===null)this._cubemapMaterial=d5();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=m5();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=VG(),this._integrationMaterial=DG();let Q=this._cubeSize,W=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/GK);for(let K=0;K<=W;K++){let H=sJ.lodToRoughness(K,W);if(K>W-MG)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(UK*Math.pow(H,4)))+0.5:0;$.roughness.value=H,$.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=BG();let W=this._blurMaterial,$=W.uniforms,Z=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=Z.texture,this._renderCube(J,0,W),$.envMap.value=J.texture,this._renderCube(Z,0,W)}}function l5(J,Q,W){return new iJ(J,{minFilter:D6,generateMipmaps:Q,type:P6,colorSpace:Z6,depthBuffer:W})}function _1(J,Q,W){return new E6({name:J,uniforms:Q,vertexShader:g0.cube_vert,fragmentShader:W,side:f8,blending:f7,depthTest:!1,depthWrite:!1})}function VG(){return _1("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${UK}u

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
	`)}function DG(){return _1("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GK}},`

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
	`)}function BG(){return _1("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${RG}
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
	`)}function m5(){return _1("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d5(){return _1("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zG(J){let Q=new WeakMap,W=new WeakMap,$=null;function Z(q,N=!1){if(q===null||q===void 0)return null;if(N)return H(q);return K(q)}function K(q){if(q&&q.isTexture){let N=q.mapping;if(N===k9||N===EJ)if(Q.has(q)){let O=Q.get(q).texture;return Y(O,q.mapping)}else{let O=q.image;if(O&&O.height>0){let V=new iJ(O.height);return V.fromEquirectangularTexture(J,q),Q.set(q,V),q.addEventListener("dispose",U),Y(V.texture,q.mapping)}else return null}}return q}function H(q){if(q&&q.isTexture&&q.isPMREMTexture!==!0){let N=q.mapping,O=N===k9||N===EJ,V=N===K1||N===L9;if(O||V){let F=W.get(q),R=F!==void 0?F.texture.pmremVersion:0;if(q.isRenderTargetTexture&&q.pmremVersion!==R){if($===null)$=new sJ(J);return F=O?$.fromEquirectangular(q,F):$.fromCubemap(q,F),F.texture.pmremVersion=q.pmremVersion,W.set(q,F),F.texture}else if(F!==void 0)return F.texture;else{let z=q.image;if(O&&z&&z.height>0||V&&z&&X(z)){if($===null)$=new sJ(J);return F=O?$.fromEquirectangular(q):$.fromCubemap(q),F.texture.pmremVersion=q.pmremVersion,W.set(q,F),q.addEventListener("dispose",G),F.texture}else return null}}}return q}function Y(q,N){if(N===k9)q.mapping=K1;else if(N===EJ)q.mapping=L9;return q}function X(q){let N=0,O=6;for(let V=0;V<O;V++)if(q[V]!==void 0)N++;return N===O}function U(q){let N=q.target;N.removeEventListener("dispose",U);let O=Q.get(N);if(O!==void 0)Q.delete(N),O.dispose()}function G(q){let N=q.target;N.removeEventListener("dispose",G);let O=W.get(N);if(O!==void 0)W.delete(N),O.dispose()}function E(){if(Q=new WeakMap,W=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:E}}function wG(J){let Q={};function W($){if(Q[$]!==void 0)return Q[$];let Z=J.getExtension($);return Q[$]=Z,Z}return{has:function($){return W($)!==null},init:function(){W("EXT_color_buffer_float"),W("WEBGL_clip_cull_distance"),W("OES_texture_float_linear"),W("EXT_color_buffer_half_float"),W("WEBGL_multisampled_render_to_texture"),W("WEBGL_render_shared_exponent")},get:function($){let Z=W($);if(Z===null)j7("WebGLRenderer: "+$+" extension not supported.");return Z}}}function _G(J,Q,W,$){let Z={},K=new WeakMap,H=new FinalizationRegistry((O)=>delete Z[O]);function Y(O){X(O.target)}function X(O){if(O.index!==null)Q.remove(O.index);for(let F in O.attributes)Q.remove(O.attributes[F]);O.removeEventListener("dispose",Y),delete Z[O.id],H.unregister(O);let V=K.get(O);if(V)Q.remove(V),K.delete(O);if($.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;W.memory.geometries--}function U(O,V){if(Z[V.id]!==void 0)return V;return V.addEventListener("dispose",Y),Z[V.id]=new WeakRef(V),H.register(V,V.id,V),W.memory.geometries++,V}function G(O){let V=O.attributes;for(let F in V)Q.update(V[F],J.ARRAY_BUFFER)}function E(O){let V=O.index,F=O.attributes.position,R=0;if(F===void 0)return;let z=V!==null?V.array.length:F.array.length/3-1,D=new(F.count>=65535?CJ:_J)(Math.ceil(z/3)*6,1),C=D.array;if(V!==null){let M=V.array;R=V.version;for(let B=0,j=0;B<z;B+=3){let p=M[B+0],S=M[B+1],g=M[B+2];C[j++]=p,C[j++]=S,C[j++]=S,C[j++]=g,C[j++]=g,C[j++]=p}}else{R=F.version;for(let M=0,B=0;M<z;M+=3){let j=M+0,p=M+1,S=M+2;C[B++]=j,C[B++]=p,C[B++]=p,C[B++]=S,C[B++]=S,C[B++]=j}}D.version=R;let P=K.get(O);if(P)Q.remove(P);K.set(O,D)}function q(O){let V=K.get(O);if(V){let F=O.index;if(F!==null){if(V.version<F.version)E(O)}}else E(O);return K.get(O)}function N(){for(let O in Z){let V=Z[O].deref();if(V!==void 0)X(V)}}return{get:U,update:G,getWireframeAttribute:q,dispose:N}}function CG(J,Q,W){let $;function Z(E){$=E}let K,H;function Y(E){K=E.type,H=E.bytesPerElement}function X(E,q){J.drawElements($,q,K,E*H),W.update(q,$,1)}function U(E,q,N){if(N===0)return;J.drawElementsInstanced($,q,K,E*H,N),W.update(q,$,N)}function G(E,q,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,q,0,K,E,0,N);let V=0;for(let F=0;F<N;F++)V+=q[F];W.update(V,$,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function PG(J){let Q={geometries:0,textures:0},W={frame:0,calls:0,triangles:0,points:0,lines:0};function $(K,H,Y){switch(W.calls++,H){case J.TRIANGLES:W.triangles+=Y*(K/3);break;case J.LINES:W.lines+=Y*(K/2);break;case J.LINE_STRIP:W.lines+=Y*(K-1);break;case J.LINE_LOOP:W.lines+=Y*K;break;case J.POINTS:W.points+=Y*K;break;default:j0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){W.calls=0,W.triangles=0,W.points=0,W.lines=0}return{memory:Q,render:W,programs:null,autoReset:!0,reset:Z,update:$}}function IG(J,Q,W){let $=new WeakMap,Z=new J8;function K(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,E=G!==void 0?G.length:0,q=$.get(Y);if(q===void 0||q.count!==E){let j=function(){M.dispose(),$.delete(Y),Y.removeEventListener("dispose",j)};if(q!==void 0)q.texture.dispose();let N=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,V=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],w=0;if(N===!0)w=1;if(O===!0)w=2;if(V===!0)w=3;let D=Y.attributes.position.count*w,C=1;if(D>Q.maxTextureSize)C=Math.ceil(D/Q.maxTextureSize),D=Q.maxTextureSize;let P=new Float32Array(D*C*4*E),M=new BJ(P,D,C,E);M.type=s6,M.needsUpdate=!0;let B=w*4;for(let p=0;p<E;p++){let S=F[p],g=R[p],o=z[p],I=D*C*4*p;for(let c=0;c<S.count;c++){let a=c*B;if(N===!0)Z.fromBufferAttribute(S,c),P[I+a+0]=Z.x,P[I+a+1]=Z.y,P[I+a+2]=Z.z,P[I+a+3]=0;if(O===!0)Z.fromBufferAttribute(g,c),P[I+a+4]=Z.x,P[I+a+5]=Z.y,P[I+a+6]=Z.z,P[I+a+7]=0;if(V===!0)Z.fromBufferAttribute(o,c),P[I+a+8]=Z.x,P[I+a+9]=Z.y,P[I+a+10]=Z.z,P[I+a+11]=o.itemSize===4?Z.w:1}}q={count:E,texture:M,size:new S0(D,C)},$.set(Y,q),Y.addEventListener("dispose",j)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,W);else{let N=0;for(let V=0;V<U.length;V++)N+=U[V];let O=Y.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",O),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",q.texture,W),X.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:K}}function AG(J,Q,W,$,Z){let K=new WeakMap;function H(U){let G=Z.render.frame,E=U.geometry,q=Q.get(U,E);if(K.get(q)!==G)Q.update(q),K.set(q,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==G){if(W.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)W.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let N=U.skeleton;if(K.get(N)!==G)N.update(),K.set(N,G)}return q}function Y(){K=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),$.releaseStatesOfObject(G),W.remove(G.instanceMatrix),G.instanceColor!==null)W.remove(G.instanceColor)}return{update:H,dispose:Y}}var TG={[hQ]:"LINEAR_TONE_MAPPING",[fQ]:"REINHARD_TONE_MAPPING",[bQ]:"CINEON_TONE_MAPPING",[xQ]:"ACES_FILMIC_TONE_MAPPING",[pQ]:"AGX_TONE_MAPPING",[lQ]:"NEUTRAL_TONE_MAPPING",[gQ]:"CUSTOM_TONE_MAPPING"};function SG(J,Q,W,$,Z,K){let H=new U6(Q,W,{type:J,depthBuffer:Z,stencilBuffer:K,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new M8;G.setAttribute("position",new e0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new e0([0,2,0,0,2,0],2));let E=new lW({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),q=new C8(G,E),N=new S9(-1,1,1,-1,0,1),O=null,V=null,F=!1,R,z=null,w=[],D=!1;this.setSize=function(C,P){if(H.setSize(C,P),Y!==null)Y.setSize(C,P);if(X!==null)X.setSize(C,P);for(let M=0;M<w.length;M++){let B=w[M];if(B.setSize)B.setSize(C,P)}},this.setEffects=function(C){w=C,D=w.length>0&&w[0].isRenderPass===!0;let{width:P,height:M}=H;if(w.length>0&&Y===null)Y=new U6(P,M,{type:P6,depthBuffer:!1,stencilBuffer:!1}),X=new U6(P,M,{type:P6,depthBuffer:!1,stencilBuffer:!1});let B=Z===!0&&w.some((j)=>j.needsDepthTexture===!0);if(B!==(H.depthTexture!==null)){if(B===!0&&U===null){if(U=new E7(P,M),K===!0)U.format=G7,U.type=x7}H.dispose(),H.depthTexture=B?U:null,H.resolveDepthBuffer=B,H.storeMultisampledDepthBuffer=B}for(let j=0;j<w.length;j++){let p=w[j];if(p.setSize)p.setSize(P,M);if(B&&p.needsDepthTexture===!0&&p.setDepthTexture)p.setDepthTexture(U)}},this.begin=function(C,P){if(F)return!1;if(C.toneMapping===C6&&w.length===0)return!1;if(z=P,P!==null){let{width:M,height:B}=P;if(H.width!==M||H.height!==B)this.setSize(M,B)}if(D===!1)C.setRenderTarget(H);return R=C.toneMapping,C.toneMapping=C6,!0},this.hasRenderPass=function(){return D},this.end=function(C,P){C.toneMapping=R,F=!0;let M=H,B=Y;for(let j=0;j<w.length;j++){let p=w[j];if(p.enabled===!1)continue;if(p.render(C,B,M,P),p.needsSwap!==!1)M=B,B=B===Y?X:Y}if(O!==C.outputColorSpace||V!==C.toneMapping){if(O=C.outputColorSpace,V=C.toneMapping,E.defines={},p0.getTransfer(O)===$8)E.defines.SRGB_TRANSFER="";let j=TG[V];if(j)E.defines[j]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=M.texture,C.setRenderTarget(z),C.render(q,N),z=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),E.dispose()}}var EK=new G8,qK=new E7(1,1),NK=new hJ(1),FK=new BJ,OK=new gW,RK=new yJ,u5=[],c5=[],n5=new Float32Array(16),s5=new Float32Array(9),i5=new Float32Array(4);function v9(J,Q,W){let $=J[0];if($<=0||$>0)return J;let Z=Q*W,K=u5[Z];if(K===void 0)K=new Float32Array(Z),u5[Z]=K;if(Q!==0){$.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=W,J[H].toArray(K,Y)}return K}function L8(J,Q){if(J.length!==Q.length)return!1;for(let W=0,$=J.length;W<$;W++)if(J[W]!==Q[W])return!1;return!0}function k8(J,Q){for(let W=0,$=Q.length;W<$;W++)J[W]=Q[W]}function oJ(J,Q){let W=c5[Q];if(W===void 0)W=new Int32Array(Q),c5[Q]=W;for(let $=0;$!==Q;++$)W[$]=J.allocateTextureUnit();return W}function jG(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1f(this.addr,Q),W[0]=Q}function vG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(L8(W,Q))return;J.uniform2fv(this.addr,Q),k8(W,Q)}}function yG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else if(Q.r!==void 0){if(W[0]!==Q.r||W[1]!==Q.g||W[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),W[0]=Q.r,W[1]=Q.g,W[2]=Q.b}else{if(L8(W,Q))return;J.uniform3fv(this.addr,Q),k8(W,Q)}}function hG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(L8(W,Q))return;J.uniform4fv(this.addr,Q),k8(W,Q)}}function fG(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(L8(W,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),k8(W,Q)}else{if(L8(W,$))return;i5.set($),J.uniformMatrix2fv(this.addr,!1,i5),k8(W,$)}}function bG(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(L8(W,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),k8(W,Q)}else{if(L8(W,$))return;s5.set($),J.uniformMatrix3fv(this.addr,!1,s5),k8(W,$)}}function xG(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(L8(W,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),k8(W,Q)}else{if(L8(W,$))return;n5.set($),J.uniformMatrix4fv(this.addr,!1,n5),k8(W,$)}}function gG(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1i(this.addr,Q),W[0]=Q}function pG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(L8(W,Q))return;J.uniform2iv(this.addr,Q),k8(W,Q)}}function lG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(L8(W,Q))return;J.uniform3iv(this.addr,Q),k8(W,Q)}}function mG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(L8(W,Q))return;J.uniform4iv(this.addr,Q),k8(W,Q)}}function dG(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1ui(this.addr,Q),W[0]=Q}function uG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(L8(W,Q))return;J.uniform2uiv(this.addr,Q),k8(W,Q)}}function cG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(L8(W,Q))return;J.uniform3uiv(this.addr,Q),k8(W,Q)}}function nG(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(L8(W,Q))return;J.uniform4uiv(this.addr,Q),k8(W,Q)}}function aJ(J){if(J.version===0)J.compareFunction=TW,J.needsUpdate=!0;return J}function sG(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=aJ(qK);else K=EK;W.setTexture2D(Q||K,Z)}function iG(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture3D(Q||OK,Z)}function oG(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=aJ(NK);else K=RK;W.setTextureCube(Q||K,Z)}function aG(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture2DArray(Q||FK,Z)}function rG(J){switch(J){case 5126:return jG;case 35664:return vG;case 35665:return yG;case 35666:return hG;case 35674:return fG;case 35675:return bG;case 35676:return xG;case 5124:case 35670:return gG;case 35667:case 35671:return pG;case 35668:case 35672:return lG;case 35669:case 35673:return mG;case 5125:return dG;case 36294:return uG;case 36295:return cG;case 36296:return nG;case 35678:case 36198:case 36298:case 36306:case 35682:return sG;case 35679:case 36299:case 36307:return iG;case 35680:case 36300:case 36308:case 36293:return oG;case 36289:case 36303:case 36311:case 36292:return aG}}function tG(J,Q){J.uniform1fv(this.addr,Q)}function eG(J,Q){let W=v9(Q,this.size,2);J.uniform2fv(this.addr,W)}function JE(J,Q){let W=v9(Q,this.size,3);J.uniform3fv(this.addr,W)}function QE(J,Q){let W=v9(Q,this.size,4);J.uniform4fv(this.addr,W)}function WE(J,Q){let W=v9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,W)}function $E(J,Q){let W=v9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,W)}function ZE(J,Q){let W=v9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,W)}function KE(J,Q){J.uniform1iv(this.addr,Q)}function HE(J,Q){J.uniform2iv(this.addr,Q)}function YE(J,Q){J.uniform3iv(this.addr,Q)}function XE(J,Q){J.uniform4iv(this.addr,Q)}function UE(J,Q){J.uniform1uiv(this.addr,Q)}function GE(J,Q){J.uniform2uiv(this.addr,Q)}function EE(J,Q){J.uniform3uiv(this.addr,Q)}function qE(J,Q){J.uniform4uiv(this.addr,Q)}function NE(J,Q,W){let $=this.cache,Z=Q.length,K=oJ(W,Z);if(!L8($,K))J.uniform1iv(this.addr,K),k8($,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=aJ(qK);else H=EK;for(let Y=0;Y!==Z;++Y)W.setTexture2D(Q[Y]||H,K[Y])}function FE(J,Q,W){let $=this.cache,Z=Q.length,K=oJ(W,Z);if(!L8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==Z;++H)W.setTexture3D(Q[H]||OK,K[H])}function OE(J,Q,W){let $=this.cache,Z=Q.length,K=oJ(W,Z);if(!L8($,K))J.uniform1iv(this.addr,K),k8($,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=aJ(NK);else H=RK;for(let Y=0;Y!==Z;++Y)W.setTextureCube(Q[Y]||H,K[Y])}function RE(J,Q,W){let $=this.cache,Z=Q.length,K=oJ(W,Z);if(!L8($,K))J.uniform1iv(this.addr,K),k8($,K);for(let H=0;H!==Z;++H)W.setTexture2DArray(Q[H]||FK,K[H])}function ME(J){switch(J){case 5126:return tG;case 35664:return eG;case 35665:return JE;case 35666:return QE;case 35674:return WE;case 35675:return $E;case 35676:return ZE;case 5124:case 35670:return KE;case 35667:case 35671:return HE;case 35668:case 35672:return YE;case 35669:case 35673:return XE;case 5125:return UE;case 36294:return GE;case 36295:return EE;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return FE;case 35680:case 36300:case 36308:case 36293:return OE;case 36289:case 36303:case 36311:case 36292:return RE}}class MK{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.setValue=rG(Q.type)}}class LK{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=ME(Q.type)}}class kK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,W){let $=this.seq;for(let Z=0,K=$.length;Z!==K;++Z){let H=$[Z];H.setValue(J,Q[H.id],W)}}}var W$=/(\w+)(\])?(\[|\.)?/g;function o5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function LE(J,Q,W){let $=J.name,Z=$.length;W$.lastIndex=0;while(!0){let K=W$.exec($),H=W$.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){o5(W,U===void 0?new MK(Y,J,Q):new LK(Y,J,Q));break}else{let E=W.map[Y];if(E===void 0)E=new kK(Y),o5(W,E);W=E}}}class w1{constructor(J,Q){this.seq=[],this.map={};let W=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<W;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);LE(H,Y,this)}let $=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(K);else Z.push(K);if($.length>0)this.seq=$.concat(Z)}setValue(J,Q,W,$){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,W,$)}setOptional(J,Q,W){let $=Q[W];if($!==void 0)this.setValue(J,W,$)}static upload(J,Q,W,$){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=W[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,$)}}static seqWithValue(J,Q){let W=[];for(let $=0,Z=J.length;$!==Z;++$){let K=J[$];if(K.id in Q)W.push(K)}return W}}function a5(J,Q,W){let $=J.createShader(Q);return J.shaderSource($,W),J.compileShader($),$}var kE=37297,VE=0;function DE(J,Q){let W=J.split(`
`),$=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,W.length);for(let H=Z;H<K;H++){let Y=H+1;$.push(`${Y===Q?">":" "} ${Y}: ${W[H]}`)}return $.join(`
`)}var r5=new y0;function BE(J){p0._getMatrix(r5,p0.workingColorSpace,J);let Q=`mat3( ${r5.elements.map((W)=>W.toFixed(4))} )`;switch(p0.getTransfer(J)){case PW:return[Q,"LinearTransferOETF"];case $8:return[Q,"sRGBTransferOETF"];default:return w0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function t5(J,Q,W){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if($&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return W.toUpperCase()+`

`+K+`

`+DE(J.getShaderSource(Q),Y)}else return K}function zE(J,Q){let W=BE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${W[1]}( vec4( ${W[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wE={[hQ]:"Linear",[fQ]:"Reinhard",[bQ]:"Cineon",[xQ]:"ACESFilmic",[pQ]:"AgX",[lQ]:"Neutral",[gQ]:"Custom"};function _E(J,Q){let W=wE[Q];if(W===void 0)return w0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+W+"ToneMapping( color ); }"}var nJ=new v;function CE(){p0.getLuminanceCoefficients(nJ);let J=nJ.x.toFixed(4),Q=nJ.y.toFixed(4),W=nJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${W} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function PE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(z1).join(`
`)}function IE(J){let Q=[];for(let W in J){let $=J[W];if($===!1)continue;Q.push("#define "+W+" "+$)}return Q.join(`
`)}function AE(J,Q){let W={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<$;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;W[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return W}function z1(J){return J!==""}function e5(J,Q){let W=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,W).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function JK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var TE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Z$(J){return J.replace(TE,SE)}function SE(J,Q){let W=g0[Q];if(W===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return Z$(W)}var jE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function QK(J){return J.replace(jE,vE)}function vE(J,Q,W,$){let Z="";for(let K=parseInt(Q);K<parseInt(W);K++)Z+=$.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function WK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var yE={[h7]:"SHADOWMAP_TYPE_PCF",[R9]:"SHADOWMAP_TYPE_VSM"};function hE(J){return yE[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fE={[L9]:"ENVMAP_MODE_REFRACTION"};function bE(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return fE[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xE={[U5]:"ENVMAP_BLENDING_MULTIPLY",[G5]:"ENVMAP_BLENDING_MIX",[E5]:"ENVMAP_BLENDING_ADD"};function gE(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return xE[J.combine]||"ENVMAP_BLENDING_NONE"}function pE(J,Q,W,$){let Z=J.getContext(),K=W.defines,H=W.vertexShader,Y=W.fragmentShader,X=hE(W),U=W.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=bE(W),E=gE(W),q=PE(W),N=IE(K),O=Z.createProgram(),V,F,R=W.glslVersion?"#version "+W.glslVersion+`
`:"";if(W.isRawShaderMaterial){if(V=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,N].filter(z1).join(`
`),V.length>0)V+=`
`;if(F=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,N].filter(z1).join(`
`),F.length>0)F+=`
`}else V=[WK(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,N,W.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",W.batching?"#define USE_BATCHING":"",W.batchingColor?"#define USE_BATCHING_COLOR":"",W.instancing?"#define USE_INSTANCING":"",W.instancingColor?"#define USE_INSTANCING_COLOR":"",W.instancingMorph?"#define USE_INSTANCING_MORPH":"",W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.map?"#define USE_MAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+G:"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.displacementMap?"#define USE_DISPLACEMENTMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.mapUv?"#define MAP_UV "+W.mapUv:"",W.alphaMapUv?"#define ALPHAMAP_UV "+W.alphaMapUv:"",W.lightMapUv?"#define LIGHTMAP_UV "+W.lightMapUv:"",W.aoMapUv?"#define AOMAP_UV "+W.aoMapUv:"",W.emissiveMapUv?"#define EMISSIVEMAP_UV "+W.emissiveMapUv:"",W.bumpMapUv?"#define BUMPMAP_UV "+W.bumpMapUv:"",W.normalMapUv?"#define NORMALMAP_UV "+W.normalMapUv:"",W.displacementMapUv?"#define DISPLACEMENTMAP_UV "+W.displacementMapUv:"",W.metalnessMapUv?"#define METALNESSMAP_UV "+W.metalnessMapUv:"",W.roughnessMapUv?"#define ROUGHNESSMAP_UV "+W.roughnessMapUv:"",W.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+W.anisotropyMapUv:"",W.clearcoatMapUv?"#define CLEARCOATMAP_UV "+W.clearcoatMapUv:"",W.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+W.clearcoatNormalMapUv:"",W.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+W.clearcoatRoughnessMapUv:"",W.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+W.diffuseRoughnessMapUv:"",W.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+W.iridescenceMapUv:"",W.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+W.iridescenceThicknessMapUv:"",W.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+W.sheenColorMapUv:"",W.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+W.sheenRoughnessMapUv:"",W.specularMapUv?"#define SPECULARMAP_UV "+W.specularMapUv:"",W.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+W.specularColorMapUv:"",W.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+W.specularIntensityMapUv:"",W.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+W.transmissionMapUv:"",W.thicknessMapUv?"#define THICKNESSMAP_UV "+W.thicknessMapUv:"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexNormals?"#define HAS_NORMAL":"",W.vertexColors?"#define USE_COLOR":"",W.vertexAlphas?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.flatShading?"#define FLAT_SHADED":"",W.skinning?"#define USE_SKINNING":"",W.morphTargets?"#define USE_MORPHTARGETS":"",W.morphNormals&&W.flatShading===!1?"#define USE_MORPHNORMALS":"",W.morphColors?"#define USE_MORPHCOLORS":"",W.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+W.morphTextureStride:"",W.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+W.morphTargetsCount:"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.sizeAttenuation?"#define USE_SIZEATTENUATION":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(z1).join(`
`),F=[WK(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,N,W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",W.map?"#define USE_MAP":"",W.matcap?"#define USE_MATCAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+U:"",W.envMap?"#define "+G:"",W.envMap?"#define "+E:"",W.envMapPMREM?"#define ENVMAP_MAX_LOD "+W.envMapMaxLod+".0":"",W.envMapPMREM?"#define ENVMAP_SIZE "+W.envMapSize+".0":"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoat?"#define USE_CLEARCOAT":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.dispersion?"#define USE_DISPERSION":"",W.retroreflection?"#define USE_RETROREFLECTION":"",W.iridescence?"#define USE_IRIDESCENCE":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaTest?"#define USE_ALPHATEST":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.sheen?"#define USE_SHEEN":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexColors||W.instancingColor?"#define USE_COLOR":"",W.vertexAlphas||W.batchingColor?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.gradientMap?"#define USE_GRADIENTMAP":"",W.flatShading?"#define FLAT_SHADED":"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",W.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",W.toneMapping!==C6?"#define TONE_MAPPING":"",W.toneMapping!==C6?g0.tonemapping_pars_fragment:"",W.toneMapping!==C6?_E("toneMapping",W.toneMapping):"",W.dithering?"#define DITHERING":"",W.opaque?"#define OPAQUE":"",g0.colorspace_pars_fragment,zE("linearToOutputTexel",W.outputColorSpace),CE(),W.useDepthPacking?"#define DEPTH_PACKING "+W.depthPacking:"",`
`].filter(z1).join(`
`);if(H=Z$(H),H=e5(H,W),H=JK(H,W),Y=Z$(Y),Y=e5(Y,W),Y=JK(Y,W),H=QK(H),Y=QK(Y),W.isRawShaderMaterial!==!0)R=`#version 300 es
`,V=[q,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+V,F=["#define varying in",W.glslVersion===SW?"":"layout(location = 0) out highp vec4 pc_fragColor;",W.glslVersion===SW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let z=R+V+H,w=R+F+Y,D=a5(Z,Z.VERTEX_SHADER,z),C=a5(Z,Z.FRAGMENT_SHADER,w);if(Z.attachShader(O,D),Z.attachShader(O,C),W.index0AttributeName!==void 0)Z.bindAttribLocation(O,0,W.index0AttributeName);else if(W.hasPositionAttribute===!0)Z.bindAttribLocation(O,0,"position");Z.linkProgram(O);function P(p){if(J.debug.checkShaderErrors){let S=Z.getProgramInfoLog(O)||"",g=Z.getShaderInfoLog(D)||"",o=Z.getShaderInfoLog(C)||"",I=S.trim(),c=g.trim(),a=o.trim(),x=!0,K0=!0;if(Z.getProgramParameter(O,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,O,D,C);else{let u=t5(Z,D,"vertex"),t=t5(Z,C,"fragment");j0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(O,Z.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+I+`
`+u+`
`+t)}else if(I!=="")w0("WebGLProgram: Program Info Log:",I);else if(c===""||a==="")K0=!1;if(K0)p.diagnostics={runnable:x,programLog:I,vertexShader:{log:c,prefix:V},fragmentShader:{log:a,prefix:F}}}Z.deleteShader(D),Z.deleteShader(C),M=new w1(Z,O),B=AE(Z,O)}let M;this.getUniforms=function(){if(M===void 0)P(this);return M};let B;this.getAttributes=function(){if(B===void 0)P(this);return B};let j=W.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(j===!1)j=Z.getProgramParameter(O,kE);return j},this.destroy=function(){$.releaseStatesOfProgram(this),Z.deleteProgram(O),this.program=void 0},this.type=W.shaderType,this.name=W.shaderName,this.id=VE++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=D,this.fragmentShader=C,this}var lE=0;class VK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,W){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(W)===!1)$.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let W of Q)if(W.usedTimes--,W.usedTimes===0)this.shaderCache.delete(W.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,W=Q.get(J);if(W===void 0)W=new Set,Q.set(J,W);return W}_getShaderStage(J){let Q=this.shaderCache,W=Q.get(J);if(W===void 0)W=new DK(J),Q.set(J,W);return W}}class DK{constructor(J){this.id=lE++,this.code=J,this.usedTimes=0}}function mE(J){return J===g7||J===LJ||J===kJ}function dE(J,Q,W,$,Z,K){let H=new zJ,Y=new VK,X=new Set,U=[],G=new Map,E=$.logarithmicDepthBuffer,q={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(M){if(X.add(M),M===0)return"uv";return`uv${M}`}function O(M,B,j,p,S,g){let o=p.fog,I=S.geometry,c=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?p.environment:null,a=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,x=Q.get(M.envMap||c,a),K0=q[M.type],u=$.precision;if(M.precision!==null){if(u=$.getMaxPrecision(M.precision),u!==M.precision)w0("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead.")}let t=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W0=t!==void 0?t.length:0,D0=0;if(I.morphAttributes.position!==void 0)D0=1;if(I.morphAttributes.normal!==void 0)D0=2;if(I.morphAttributes.color!==void 0)D0=3;let i,Q0,k0,I0;if(K0){let F0=j6[K0];i=F0.vertexShader,Q0=F0.fragmentShader}else{i=M.vertexShader,Q0=M.fragmentShader;let F0=Y.getVertexShaderStage(M),t0=Y.getFragmentShaderStage(M);Y.update(M,F0,t0),k0=F0.id,I0=t0.id}let A0=J.getRenderTarget(),V0=J.state.buffers.depth.getReversed(),a0=S.isInstancedMesh===!0,m0=S.isBatchedMesh===!0,b0=!!M.map,Y8=!!M.matcap,n0=!!x,q8=n0&&x.isPMREMTexture===!0,N8=!!M.aoMap,c8=!!M.lightMap,e8=!!M.bumpMap&&M.wireframe===!1,F8=!!M.normalMap,T8=!!M.displacementMap,n8=!!M.emissiveMap,s8=!!M.metalnessMap,F6=!!M.roughnessMap,y=M.anisotropy>0,O6=M.clearcoat>0,r0=M.diffuseRoughness>0,D8=M.dispersion>0,E0=M.retroreflectivity>0,K8=M.iridescence>0,T0=M.sheen>0,h0=M.transmission>0,S8=y&&!!M.anisotropyMap,_=O6&&!!M.clearcoatMap,L=O6&&!!M.clearcoatNormalMap,h=O6&&!!M.clearcoatRoughnessMap,e=r0&&!!M.diffuseRoughnessMap,r=K8&&!!M.iridescenceMap,Z0=K8&&!!M.iridescenceThicknessMap,X0=T0&&!!M.sheenColorMap,m=T0&&!!M.sheenRoughnessMap,s=!!M.specularMap,H0=!!M.specularColorMap,A=!!M.specularIntensityMap,n=h0&&!!M.transmissionMap,d=h0&&!!M.thicknessMap,J0=!!M.gradientMap,$0=!!M.alphaMap,G0=M.alphaTest>0,_0=!!M.alphaHash,z0=!!M.extensions,N0=C6;if(M.toneMapped){if(A0===null||A0.isXRRenderTarget===!0)N0=J.toneMapping}let C0=q8?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,x0={shaderID:K0,shaderType:M.type,shaderName:M.name,vertexShader:i,fragmentShader:Q0,defines:M.defines,customVertexShaderID:k0,customFragmentShaderID:I0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:m0,batchingColor:m0&&S._colorsTexture!==null,instancing:a0,instancingColor:a0&&S.instanceColor!==null,instancingMorph:a0&&S.morphTexture!==null,outputColorSpace:A0===null?J.outputColorSpace:A0.isXRRenderTarget===!0?A0.texture.colorSpace:p0.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:b0,matcap:Y8,envMap:n0,envMapMode:n0&&x.mapping,envMapPMREM:q8,envMapMaxLod:q8?C0.length-1:null,envMapSize:q8?C0[0].width:null,aoMap:N8,lightMap:c8,bumpMap:e8,normalMap:F8,displacementMap:T8,emissiveMap:n8,normalMapObjectSpace:F8&&M.normalMapType===k5,normalMapTangentSpace:F8&&M.normalMapType===CW,packedNormalMap:F8&&M.normalMapType===CW&&mE(M.normalMap.format),metalnessMap:s8,roughnessMap:F6,anisotropy:y,anisotropyMap:S8,clearcoat:O6,clearcoatMap:_,clearcoatNormalMap:L,clearcoatRoughnessMap:h,diffuseRoughness:r0,diffuseRoughnessMap:e,dispersion:D8,retroreflection:E0,iridescence:K8,iridescenceMap:r,iridescenceThicknessMap:Z0,sheen:T0,sheenColorMap:X0,sheenRoughnessMap:m,specularMap:s,specularColorMap:H0,specularIntensityMap:A,transmission:h0,transmissionMap:n,thicknessMap:d,gradientMap:J0,opaque:M.transparent===!1&&M.blending===$1&&M.alphaToCoverage===!1,alphaMap:$0,alphaTest:G0,alphaHash:_0,combine:M.combine,mapUv:b0&&N(M.map.channel),aoMapUv:N8&&N(M.aoMap.channel),lightMapUv:c8&&N(M.lightMap.channel),bumpMapUv:e8&&N(M.bumpMap.channel),normalMapUv:F8&&N(M.normalMap.channel),displacementMapUv:T8&&N(M.displacementMap.channel),emissiveMapUv:n8&&N(M.emissiveMap.channel),metalnessMapUv:s8&&N(M.metalnessMap.channel),roughnessMapUv:F6&&N(M.roughnessMap.channel),anisotropyMapUv:S8&&N(M.anisotropyMap.channel),clearcoatMapUv:_&&N(M.clearcoatMap.channel),clearcoatNormalMapUv:L&&N(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&N(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&N(M.diffuseRoughnessMap.channel),iridescenceMapUv:r&&N(M.iridescenceMap.channel),iridescenceThicknessMapUv:Z0&&N(M.iridescenceThicknessMap.channel),sheenColorMapUv:X0&&N(M.sheenColorMap.channel),sheenRoughnessMapUv:m&&N(M.sheenRoughnessMap.channel),specularMapUv:s&&N(M.specularMap.channel),specularColorMapUv:H0&&N(M.specularColorMap.channel),specularIntensityMapUv:A&&N(M.specularIntensityMap.channel),transmissionMapUv:n&&N(M.transmissionMap.channel),thicknessMapUv:d&&N(M.thicknessMap.channel),alphaMapUv:$0&&N(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(F8||y),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!I.attributes.uv&&(b0||$0),fog:!!o,useFog:M.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&F8===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:V0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W0,morphTextureStride:D0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numLightProbeGrids:g.filter((F0)=>F0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:N0,decodeVideoTexture:b0&&M.map.isVideoTexture===!0&&p0.getTransfer(M.map.colorSpace)===$8,decodeVideoTextureEmissive:n8&&M.emissiveMap.isVideoTexture===!0&&p0.getTransfer(M.emissiveMap.colorSpace)===$8,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===i8,flipSided:M.side===f8,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:z0&&M.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z0&&M.extensions.multiDraw===!0||m0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return x0.vertexUv1s=X.has(1),x0.vertexUv2s=X.has(2),x0.vertexUv3s=X.has(3),X.clear(),x0}function V(M){let B=[];if(M.shaderID)B.push(M.shaderID);else B.push(M.customVertexShaderID),B.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let j in M.defines)B.push(j),B.push(M.defines[j]);if(M.isRawShaderMaterial===!1)F(B,M),R(B,M),B.push(J.outputColorSpace);return B.push(M.customProgramCacheKey),B.join()}function F(M,B){M.push(B.precision),M.push(B.outputColorSpace),M.push(B.envMapMode),M.push(B.envMapPMREM),M.push(B.envMapMaxLod),M.push(B.envMapSize),M.push(B.mapUv),M.push(B.alphaMapUv),M.push(B.lightMapUv),M.push(B.aoMapUv),M.push(B.bumpMapUv),M.push(B.normalMapUv),M.push(B.displacementMapUv),M.push(B.emissiveMapUv),M.push(B.metalnessMapUv),M.push(B.roughnessMapUv),M.push(B.anisotropyMapUv),M.push(B.clearcoatMapUv),M.push(B.clearcoatNormalMapUv),M.push(B.clearcoatRoughnessMapUv),M.push(B.diffuseRoughnessMapUv),M.push(B.iridescenceMapUv),M.push(B.iridescenceThicknessMapUv),M.push(B.sheenColorMapUv),M.push(B.sheenRoughnessMapUv),M.push(B.specularMapUv),M.push(B.specularColorMapUv),M.push(B.specularIntensityMapUv),M.push(B.transmissionMapUv),M.push(B.thicknessMapUv),M.push(B.combine),M.push(B.fogExp2),M.push(B.sizeAttenuation),M.push(B.morphTargetsCount),M.push(B.numSunLights),M.push(B.numDirLights),M.push(B.numPointLights),M.push(B.numSpotLights),M.push(B.numSpotLightMaps),M.push(B.numHemiLights),M.push(B.numRectAreaLights),M.push(B.numSunLightShadows),M.push(B.numDirLightShadows),M.push(B.numPointLightShadows),M.push(B.numSpotLightShadows),M.push(B.numSpotLightShadowsWithMaps),M.push(B.numLightProbes),M.push(B.numLightProbeGrids),M.push(B.shadowMapType),M.push(B.toneMapping),M.push(B.numClippingPlanes),M.push(B.numClipIntersection),M.push(B.depthPacking)}function R(M,B){if(H.disableAll(),B.instancing)H.enable(0);if(B.instancingColor)H.enable(1);if(B.instancingMorph)H.enable(2);if(B.matcap)H.enable(3);if(B.envMap)H.enable(4);if(B.normalMapObjectSpace)H.enable(5);if(B.normalMapTangentSpace)H.enable(6);if(B.clearcoat)H.enable(7);if(B.iridescence)H.enable(8);if(B.alphaTest)H.enable(9);if(B.vertexColors)H.enable(10);if(B.vertexAlphas)H.enable(11);if(B.vertexUv1s)H.enable(12);if(B.vertexUv2s)H.enable(13);if(B.vertexUv3s)H.enable(14);if(B.vertexTangents)H.enable(15);if(B.anisotropy)H.enable(16);if(B.alphaHash)H.enable(17);if(B.batching)H.enable(18);if(B.dispersion)H.enable(19);if(B.retroreflection)H.enable(24);if(B.diffuseRoughness)H.enable(25);if(B.batchingColor)H.enable(20);if(B.gradientMap)H.enable(21);if(B.packedNormalMap)H.enable(22);if(B.vertexNormals)H.enable(23);if(M.push(H.mask),H.disableAll(),B.fog)H.enable(0);if(B.useFog)H.enable(1);if(B.flatShading)H.enable(2);if(B.logarithmicDepthBuffer)H.enable(3);if(B.reversedDepthBuffer)H.enable(4);if(B.skinning)H.enable(5);if(B.morphTargets)H.enable(6);if(B.morphNormals)H.enable(7);if(B.morphColors)H.enable(8);if(B.premultipliedAlpha)H.enable(9);if(B.shadowMapEnabled)H.enable(10);if(B.doubleSided)H.enable(11);if(B.flipSided)H.enable(12);if(B.useDepthPacking)H.enable(13);if(B.dithering)H.enable(14);if(B.transmission)H.enable(15);if(B.sheen)H.enable(16);if(B.opaque)H.enable(17);if(B.pointsUvs)H.enable(18);if(B.decodeVideoTexture)H.enable(19);if(B.decodeVideoTextureEmissive)H.enable(20);if(B.alphaToCoverage)H.enable(21);if(B.numLightProbeGrids>0)H.enable(22);if(B.hasPositionAttribute)H.enable(23);M.push(H.mask)}function z(M){let B=q[M.type],j;if(B){let p=j6[B];j=S5.clone(p.uniforms)}else j=M.uniforms;return j}function w(M,B){let j=G.get(B);if(j!==void 0)++j.usedTimes;else j=new pE(J,B,M,Z),U.push(j),G.set(B,j);return j}function D(M){if(--M.usedTimes===0){let B=U.indexOf(M);U[B]=U[U.length-1],U.pop(),G.delete(M.cacheKey),M.destroy()}}function C(M){Y.remove(M)}function P(){Y.dispose()}return{getParameters:O,getProgramCacheKey:V,getUniforms:z,acquireProgram:w,releaseProgram:D,releaseShaderCache:C,programs:U,dispose:P}}function uE(){let J=new WeakMap;function Q(H){return J.has(H)}function W(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function $(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:W,remove:$,update:Z,dispose:K}}function cE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function $K(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function ZK(){let J=[],Q=0,W=[],$=[],Z=[];function K(){Q=0,W.length=0,$.length=0,Z.length=0}function H(q){let N=0;if(q.isInstancedMesh)N+=2;if(q.isSkinnedMesh)N+=1;return N}function Y(q,N,O,V,F,R){let z=J[Q];if(z===void 0)z={id:q.id,object:q,geometry:N,material:O,materialVariant:H(q),groupOrder:V,renderOrder:q.renderOrder,z:F,group:R},J[Q]=z;else z.id=q.id,z.object=q,z.geometry=N,z.material=O,z.materialVariant=H(q),z.groupOrder=V,z.renderOrder=q.renderOrder,z.z=F,z.group=R;return Q++,z}function X(q,N,O,V,F,R,z){if(z.reversedDepth===!0)F=-F;let w=Y(q,N,O,V,F,R);if(O.transmission>0)$.push(w);else if(O.transparent===!0)Z.push(w);else W.push(w)}function U(q,N,O,V,F,R){let z=Y(q,N,O,V,F,R);if(O.transmission>0)$.unshift(z);else if(O.transparent===!0)Z.unshift(z);else W.unshift(z)}function G(q,N){if(W.length>1)W.sort(q||cE);if($.length>1)$.sort(N||$K);if(Z.length>1)Z.sort(N||$K)}function E(){for(let q=Q,N=J.length;q<N;q++){let O=J[q];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:W,transmissive:$,transparent:Z,init:K,push:X,unshift:U,finish:E,sort:G}}function nE(){let J=new WeakMap;function Q($,Z){let K=J.get($),H;if(K===void 0)H=new ZK,J.set($,[H]);else if(Z>=K.length)H=new ZK,K.push(H);else H=K[Z];return H}function W(){J=new WeakMap}return{get:Q,dispose:W}}function sE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={direction:new v,color:new P0};break;case"SpotLight":W={position:new v,direction:new v,color:new P0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":W={position:new v,color:new P0,distance:0,decay:0};break;case"HemisphereLight":W={direction:new v,skyColor:new P0,groundColor:new P0};break;case"RectAreaLight":W={color:new P0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=W,W}}}function iE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S0};break;case"SpotLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S0};break;case"PointLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=W,W}}}var oE=0;function aE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function rE(J){let Q=new sE,W=iE(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new v);let Z=new v,K=new v0,H=new v0;function Y(U){let G=0,E=0,q=0;for(let g=0;g<9;g++)$.probe[g].set(0,0,0);let N=0,O=0,V=0,F=0,R=0,z=0,w=0,D=0,C=0,P=0,M=0,B=0,j=0,p=0;U.sort(aE);for(let g=0,o=U.length;g<o;g++){let I=U[g],c=I.color,a=I.intensity,x=I.distance,K0=null;if(I.shadow&&I.shadow.map)if(I.shadow.map.texture.format===g7)K0=I.shadow.map.texture;else K0=I.shadow.map.depthTexture||I.shadow.map.texture;if(I.isAmbientLight)G+=c.r*a,E+=c.g*a,q+=c.b*a;else if(I.isLightProbe){for(let u=0;u<9;u++)$.probe[u].addScaledVector(I.sh.coefficients[u],a);p++}else if(I.isSunLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let t=I.shadow,W0=W.get(I);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),$.sunShadow[O]=W0,$.sunShadowMap[O]=K0;let D0=t.getViewportCount();for(let i=0;i<D0;i++)$.sunShadowMatrix[V+i]=t.getMatrix(i),$.sunShadowCascade[V+i]=t._cascadeData[i];V+=D0,O++}$.sun[N]=u,N++}else if(I.isDirectionalLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let t=I.shadow,W0=W.get(I);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.directionalShadow[F]=W0,$.directionalShadowMap[F]=K0,$.directionalShadowMatrix[F]=I.shadow.matrix,C++}$.directional[F]=u,F++}else if(I.isSpotLight){let u=Q.get(I);u.position.setFromMatrixPosition(I.matrixWorld),u.color.copy(c).multiplyScalar(a),u.distance=x,u.coneCos=Math.cos(I.angle),u.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),u.decay=I.decay,$.spot[z]=u;let t=I.shadow;if(I.map){if($.spotLightMap[B]=I.map,B++,t.updateMatrices(I),I.castShadow)j++}if($.spotLightMatrix[z]=t.matrix,I.castShadow){let W0=W.get(I);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.spotShadow[z]=W0,$.spotShadowMap[z]=K0,M++}z++}else if(I.isRectAreaLight){let u=Q.get(I);u.color.copy(c).multiplyScalar(a),u.halfWidth.set(I.width*0.5,0,0),u.halfHeight.set(0,I.height*0.5,0),$.rectArea[w]=u,w++}else if(I.isPointLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),u.distance=I.distance,u.decay=I.decay,I.castShadow){let t=I.shadow,W0=W.get(I);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,W0.shadowCameraNear=t.camera.near,W0.shadowCameraFar=t.camera.far,$.pointShadow[R]=W0,$.pointShadowMap[R]=K0,$.pointShadowMatrix[R]=I.shadow.matrix,P++}$.point[R]=u,R++}else if(I.isHemisphereLight){let u=Q.get(I);u.skyColor.copy(I.color).multiplyScalar(a),u.groundColor.copy(I.groundColor).multiplyScalar(a),$.hemi[D]=u,D++}}if(w>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=q0.LTC_FLOAT_1,$.rectAreaLTC2=q0.LTC_FLOAT_2;else $.rectAreaLTC1=q0.LTC_HALF_1,$.rectAreaLTC2=q0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=E,$.ambient[2]=q;let S=$.hash;if(S.sunLength!==N||S.directionalLength!==F||S.pointLength!==R||S.spotLength!==z||S.rectAreaLength!==w||S.hemiLength!==D||S.numSunShadows!==O||S.numDirectionalShadows!==C||S.numPointShadows!==P||S.numSpotShadows!==M||S.numSpotMaps!==B||S.numLightProbes!==p)$.sun.length=N,$.directional.length=F,$.spot.length=z,$.rectArea.length=w,$.point.length=R,$.hemi.length=D,$.sunShadow.length=O,$.sunShadowMap.length=O,$.sunShadowMatrix.length=V,$.sunShadowCascade.length=V,$.directionalShadow.length=C,$.directionalShadowMap.length=C,$.directionalShadowMatrix.length=C,$.pointShadow.length=P,$.pointShadowMap.length=P,$.pointShadowMatrix.length=P,$.spotShadow.length=M,$.spotShadowMap.length=M,$.spotLightMatrix.length=M+B-j,$.spotLightMap.length=B,$.numSpotLightShadowsWithMaps=j,$.numLightProbes=p,S.sunLength=N,S.directionalLength=F,S.pointLength=R,S.spotLength=z,S.rectAreaLength=w,S.hemiLength=D,S.numSunShadows=O,S.numDirectionalShadows=C,S.numPointShadows=P,S.numSpotShadows=M,S.numSpotMaps=B,S.numLightProbes=p,$.version=oE++}function X(U,G){let E=0,q=0,N=0,O=0,V=0,F=0,R=G.matrixWorldInverse;for(let z=0,w=U.length;z<w;z++){let D=U[z];if(D.isSunLight){let C=$.sun[E];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(R),E++}else if(D.isDirectionalLight){let C=$.directional[q];C.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(R),q++}else if(D.isSpotLight){let C=$.spot[O];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(R),C.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(R),O++}else if(D.isRectAreaLight){let C=$.rectArea[V];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(R),H.identity(),K.copy(D.matrixWorld),K.premultiply(R),H.extractRotation(K),C.halfWidth.set(D.width*0.5,0,0),C.halfHeight.set(0,D.height*0.5,0),C.halfWidth.applyMatrix4(H),C.halfHeight.applyMatrix4(H),V++}else if(D.isPointLight){let C=$.point[N];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(R),N++}else if(D.isHemisphereLight){let C=$.hemi[F];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(R),F++}}}return{setup:Y,setupView:X,state:$}}function KK(J){let Q=new rE(J),W=[],$=[],Z=[];function K(E){G.camera=E,W.length=0,$.length=0,Z.length=0}function H(E){if(E.isLightProbeGrid)Z.push(E);else W.push(E)}function Y(E){$.push(E)}function X(){Q.setup(W),Z.sort((E,q)=>E.priority-q.priority||E.id-q.id)}function U(E){Q.setupView(W,E)}let G={lightsArray:W,shadowsArray:$,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function tE(J){let Q=new WeakMap;function W(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new KK(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new KK(J),H.push(Y);else Y=H[K];return Y}function $(){Q=new WeakMap}return{get:W,dispose:$}}var eE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jq=`uniform sampler2D shadow_pass;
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
}`,Qq=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],Wq=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],HK=new v0,B1=new v,$$=new v;function $q(J,Q,W){let $=new y7,Z=new S0,K=new S0,H=new J8,Y=new mW,X=new dW,U={},G=W.maxTextureSize,E={[X7]:f8,[f8]:X7,[i8]:i8},q=new E6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new S0},radius:{value:4}},vertexShader:eE,fragmentShader:Jq}),N=q.clone();N.defines.HORIZONTAL_PASS=1;let O=new M8;O.setAttribute("position",new A8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new C8(O,q),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h7;let R=this.type;this.render=function(P,M,B){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(P.length===0)return;if(this.type===hZ)w0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=h7;let j=J.getRenderTarget(),p=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(f7),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let o=R!==this.type;if(o)M.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((c)=>c.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,c=P.length;I<c;I++){let a=P[I],x=a.shadow;if(x===void 0){w0("WebGLShadowMap:",a,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let K0=x.getFrameExtents();if(Z.multiply(K0),K.copy(x.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/K0.x),Z.x=K.x*K0.x,x.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/K0.y),Z.y=K.y*K0.y,x.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=u,x.map===null||o===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===R9){if(a.isPointLight){w0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new U6(Z.x,Z.y,{format:g7,type:P6,minFilter:b8,magFilter:b8,generateMipmaps:!1}),x.map.texture.name=a.name+".shadowMap",x.map.depthTexture=new E7(Z.x,Z.y,s6),x.map.depthTexture.name=a.name+".shadowMapDepth",x.map.depthTexture.format=z9,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=V6,x.map.depthTexture.magFilter=V6}else{if(a.isPointLight)x.map=new iJ(Z.x),x.map.depthTexture=new hJ(Z.x,U7);else x.map=new U6(Z.x,Z.y),x.map.depthTexture=new E7(Z.x,Z.y,U7);if(x.map.depthTexture.name=a.name+".shadowMap",x.map.depthTexture.format=z9,this.type===h7)x.map.depthTexture.compareFunction=u?AW:IW,x.map.depthTexture.minFilter=b8,x.map.depthTexture.magFilter=b8;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=V6,x.map.depthTexture.magFilter=V6}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let t=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(a.isPointLight!==!0)x.updateMatrices(a,B);let W0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:B.layers;for(let D0=0;D0<t;D0++){let i=x.getCamera(D0);if(a.isPointLight){let{camera:Q0,matrix:k0}=x,I0=a.distance||Q0.far;if(I0!==Q0.far)Q0.far=I0,Q0.updateProjectionMatrix();B1.setFromMatrixPosition(a.matrixWorld),Q0.position.copy(B1),$$.copy(Q0.position),$$.add(Qq[D0]),Q0.up.copy(Wq[D0]),Q0.lookAt($$),Q0.updateMatrixWorld(),k0.makeTranslation(-B1.x,-B1.y,-B1.z),HK.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(HK,Q0.coordinateSystem,Q0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,D0),J.clear();else{if(D0===0)J.setRenderTarget(x.map),J.clear();let Q0=x.getViewport(D0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),g.viewport(H)}$=x.getFrustum(D0),D(M,B,i,a,W0,this.type)}if(x.isPointLightShadow!==!0&&this.type===R9)z(x,B);x.needsUpdate=!1}R=this.type,F.needsUpdate=!1,J.setRenderTarget(j,p,S)};function z(P,M){let B=Q.update(V);if(q.defines.VSM_SAMPLES!==P.blurSamples)q.defines.VSM_SAMPLES=P.blurSamples,N.defines.VSM_SAMPLES=P.blurSamples,q.needsUpdate=!0,N.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new U6(Z.x,Z.y,{format:g7,type:P6});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);q.uniforms.shadow_pass.value=P.map.depthTexture,q.uniforms.resolution.value.set(P.map.width,P.map.height),q.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(M,null,B,q,V,null),N.uniforms.shadow_pass.value=P.mapPass.texture,N.uniforms.resolution.value.set(P.map.width,P.map.height),N.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(M,null,B,N,V,null)}function w(P,M,B,j){let p=null,S=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)p=S;else if(p=B.isPointLight===!0?X:Y,J.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let g=p.uuid,o=M.uuid,I=U[g];if(I===void 0)I={},U[g]=I;let c=I[o];if(c===void 0)c=p.clone(),I[o]=c,M.addEventListener("dispose",C);p=c}if(p.visible=M.visible,p.wireframe=M.wireframe,j===R9)p.side=M.shadowSide!==null?M.shadowSide:M.side;else p.side=M.shadowSide!==null?M.shadowSide:E[M.side];if(p.alphaMap=M.alphaMap,p.alphaTest=M.alphaToCoverage===!0?0.5:M.alphaTest,p.map=M.map,p.clipShadows=M.clipShadows,p.clippingPlanes=M.clippingPlanes,p.clipIntersection=M.clipIntersection,p.displacementMap=M.displacementMap,p.displacementScale=M.displacementScale,p.displacementBias=M.displacementBias,p.wireframeLinewidth=M.wireframeLinewidth,p.linewidth=M.linewidth,B.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let g=J.properties.get(p);g.light=B}return p}function D(P,M,B,j,p,S){if(P.visible===!1)return;if(P.layers.test(p)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&S===R9)&&(!P.frustumCulled||P.intersectsFrustum($))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);let I=Q.update(P),c=P.material;if(Array.isArray(c)){let a=I.groups;for(let x=0,K0=a.length;x<K0;x++){let u=a[x],t=c[u.materialIndex];if(t&&t.visible){let W0=w(P,t,j,S);P.onBeforeShadow(J,P,M,B,I,W0,u),J.renderBufferDirect(B,null,I,W0,P,u),P.onAfterShadow(J,P,M,B,I,W0,u)}}}else if(c.visible){let a=w(P,c,j,S);P.onBeforeShadow(J,P,M,B,I,a,null),J.renderBufferDirect(B,null,I,a,P,null),P.onAfterShadow(J,P,M,B,I,a,null)}}}let o=P.children;for(let I=0,c=o.length;I<c;I++)D(o[I],M,B,j,p,S)}function C(P){P.target.removeEventListener("dispose",C);for(let B in U){let j=U[B],p=P.target.uuid;if(p in j)j[p].dispose(),delete j[p]}}}function Zq(J,Q){function W(){let A=!1,n=new J8,d=null,J0=new J8(0,0,0,0);return{setMask:function($0){if(d!==$0&&!A)J.colorMask($0,$0,$0,$0),d=$0},setLocked:function($0){A=$0},setClear:function($0,G0,_0,z0,N0){if(N0===!0)$0*=z0,G0*=z0,_0*=z0;if(n.set($0,G0,_0,z0),J0.equals(n)===!1)J.clearColor($0,G0,_0,z0),J0.copy(n)},reset:function(){A=!1,d=null,J0.set(-1,0,0,0)}}}function $(){let A=!1,n=!1,d=null,J0=null,$0=null;return{setReversed:function(G0){if(n!==G0){let _0=Q.get("EXT_clip_control");if(G0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);n=G0;let z0=$0;$0=null,this.setClear(z0)}},getReversed:function(){return n},setTest:function(G0){if(G0)V0(J.DEPTH_TEST);else a0(J.DEPTH_TEST)},setMask:function(G0){if(d!==G0&&!A)J.depthMask(G0),d=G0},setFunc:function(G0){if(n)G0=I5[G0];if(J0!==G0){switch(G0){case W5:J.depthFunc(J.NEVER);break;case $5:J.depthFunc(J.ALWAYS);break;case Z5:J.depthFunc(J.LESS);break;case yQ:J.depthFunc(J.LEQUAL);break;case K5:J.depthFunc(J.EQUAL);break;case H5:J.depthFunc(J.GEQUAL);break;case Y5:J.depthFunc(J.GREATER);break;case X5:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=G0}},setLocked:function(G0){A=G0},setClear:function(G0){if($0!==G0){if($0=G0,n)G0=1-G0;J.clearDepth(G0)}},reset:function(){A=!1,d=null,J0=null,$0=null,n=!1}}}function Z(){let A=!1,n=null,d=null,J0=null,$0=null,G0=null,_0=null,z0=null,N0=null;return{setTest:function(C0){if(!A)if(C0)V0(J.STENCIL_TEST);else a0(J.STENCIL_TEST)},setMask:function(C0){if(n!==C0&&!A)J.stencilMask(C0),n=C0},setFunc:function(C0,x0,F0){if(d!==C0||J0!==x0||$0!==F0)J.stencilFunc(C0,x0,F0),d=C0,J0=x0,$0=F0},setOp:function(C0,x0,F0){if(G0!==C0||_0!==x0||z0!==F0)J.stencilOp(C0,x0,F0),G0=C0,_0=x0,z0=F0},setLocked:function(C0){A=C0},setClear:function(C0){if(N0!==C0)J.clearStencil(C0),N0=C0},reset:function(){A=!1,n=null,d=null,J0=null,$0=null,G0=null,_0=null,z0=null,N0=null}}}let K=new W,H=new $,Y=new Z,X={},U=new WeakMap,G={},E={},q={},N=new WeakMap,O=[],V=null,F=!1,R=null,z=null,w=null,D=null,C=null,P=null,M=null,B=new P0(0,0,0),j=0,p=!1,S=null,g=null,o=null,I=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,K0=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)K0=parseFloat(/^WebGL (\d)/.exec(u)[1]),x=K0>=1;else if(u.indexOf("OpenGL ES")!==-1)K0=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),x=K0>=2;let t=null,W0={},D0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),Q0=new J8().fromArray(D0),k0=new J8().fromArray(i);function I0(A,n,d,J0){let $0=new Uint8Array(4),G0=J.createTexture();J.bindTexture(A,G0),J.texParameteri(A,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(A,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<d;_0++)if(A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,$0);else J.texImage2D(n+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,$0);return G0}let A0={};A0[J.TEXTURE_2D]=I0(J.TEXTURE_2D,J.TEXTURE_2D,1),A0[J.TEXTURE_CUBE_MAP]=I0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),A0[J.TEXTURE_2D_ARRAY]=I0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),A0[J.TEXTURE_3D]=I0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),V0(J.DEPTH_TEST),H.setFunc(yQ),e8(!1),F8(SQ),V0(J.CULL_FACE),N8(f7);function V0(A){if(G[A]!==!0)J.enable(A),G[A]=!0}function a0(A){if(G[A]!==!1)J.disable(A),G[A]=!1}function m0(A,n){if(q[A]!==n){if(J.bindFramebuffer(A,n),q[A]=n,A===J.DRAW_FRAMEBUFFER)q[J.FRAMEBUFFER]=n;if(A===J.FRAMEBUFFER)q[J.DRAW_FRAMEBUFFER]=n;return!0}return!1}function b0(A,n){let d=O,J0=!1;if(A){if(d=N.get(n),d===void 0)d=[],N.set(n,d);let $0=A.textures;if(d.length!==$0.length||d[0]!==J.COLOR_ATTACHMENT0){for(let G0=0,_0=$0.length;G0<_0;G0++)d[G0]=J.COLOR_ATTACHMENT0+G0;d.length=$0.length,J0=!0}}else if(d[0]!==J.BACK)d[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(d)}function Y8(A){if(V!==A)return J.useProgram(A),V=A,!0;return!1}let n0={[M9]:J.FUNC_ADD,[bZ]:J.FUNC_SUBTRACT,[xZ]:J.FUNC_REVERSE_SUBTRACT};n0[gZ]=J.MIN,n0[pZ]=J.MAX;let q8={[lZ]:J.ZERO,[mZ]:J.ONE,[dZ]:J.SRC_COLOR,[cZ]:J.SRC_ALPHA,[rZ]:J.SRC_ALPHA_SATURATE,[oZ]:J.DST_COLOR,[sZ]:J.DST_ALPHA,[uZ]:J.ONE_MINUS_SRC_COLOR,[nZ]:J.ONE_MINUS_SRC_ALPHA,[aZ]:J.ONE_MINUS_DST_COLOR,[iZ]:J.ONE_MINUS_DST_ALPHA,[tZ]:J.CONSTANT_COLOR,[eZ]:J.ONE_MINUS_CONSTANT_COLOR,[J5]:J.CONSTANT_ALPHA,[Q5]:J.ONE_MINUS_CONSTANT_ALPHA};function N8(A,n,d,J0,$0,G0,_0,z0,N0,C0){if(A===f7){if(F===!0)a0(J.BLEND),F=!1;return}if(F===!1)V0(J.BLEND),F=!0;if(A!==fZ){if(A!==R||C0!==p){if(z!==M9||C!==M9)J.blendEquation(J.FUNC_ADD),z=M9,C=M9;if(C0)switch(A){case $1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case Z1:J.blendFunc(J.ONE,J.ONE);break;case jQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case vQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:j0("WebGLState: Invalid blending: ",A);break}else switch(A){case $1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case Z1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case jQ:j0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vQ:j0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:j0("WebGLState: Invalid blending: ",A);break}w=null,D=null,P=null,M=null,B.set(0,0,0),j=0,R=A,p=C0}return}if($0=$0||n,G0=G0||d,_0=_0||J0,n!==z||$0!==C)J.blendEquationSeparate(n0[n],n0[$0]),z=n,C=$0;if(d!==w||J0!==D||G0!==P||_0!==M)J.blendFuncSeparate(q8[d],q8[J0],q8[G0],q8[_0]),w=d,D=J0,P=G0,M=_0;if(z0.equals(B)===!1||N0!==j)J.blendColor(z0.r,z0.g,z0.b,N0),B.copy(z0),j=N0;R=A,p=!1}function c8(A,n){A.side===i8?a0(J.CULL_FACE):V0(J.CULL_FACE);let d=A.side===f8;if(n)d=!d;e8(d),A.blending===$1&&A.transparent===!1?N8(f7):N8(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),H.setFunc(A.depthFunc),H.setTest(A.depthTest),H.setMask(A.depthWrite),K.setMask(A.colorWrite);let J0=A.stencilWrite;if(Y.setTest(J0),J0)Y.setMask(A.stencilWriteMask),Y.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),Y.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass);n8(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?V0(J.SAMPLE_ALPHA_TO_COVERAGE):a0(J.SAMPLE_ALPHA_TO_COVERAGE)}function e8(A){if(S!==A){if(A)J.frontFace(J.CW);else J.frontFace(J.CCW);S=A}}function F8(A){if(A!==vZ){if(V0(J.CULL_FACE),A!==g)if(A===SQ)J.cullFace(J.BACK);else if(A===yZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else a0(J.CULL_FACE);g=A}function T8(A){if(A!==o){if(x)J.lineWidth(A);o=A}}function n8(A,n,d){if(A){if(V0(J.POLYGON_OFFSET_FILL),I!==n||c!==d){if(I=n,c=d,H.getReversed())n=-n,d=-d;J.polygonOffset(n,d)}}else a0(J.POLYGON_OFFSET_FILL)}function s8(A){if(A)V0(J.SCISSOR_TEST);else a0(J.SCISSOR_TEST)}function F6(A){if(A===void 0)A=J.TEXTURE0+a-1;if(t!==A)J.activeTexture(A),t=A}function y(A,n,d){if(d===void 0)if(t===null)d=J.TEXTURE0+a-1;else d=t;let J0=W0[d];if(J0===void 0)J0={type:void 0,texture:void 0},W0[d]=J0;if(J0.type!==A||J0.texture!==n){if(t!==d)J.activeTexture(d),t=d;J.bindTexture(A,n||A0[A]),J0.type=A,J0.texture=n}}function O6(){let A=W0[t];if(A!==void 0&&A.type!==void 0)J.bindTexture(A.type,null),A.type=void 0,A.texture=void 0}function r0(){try{J.compressedTexImage2D(...arguments)}catch(A){j0("WebGLState:",A)}}function D8(){try{J.compressedTexImage3D(...arguments)}catch(A){j0("WebGLState:",A)}}function E0(){try{J.texSubImage2D(...arguments)}catch(A){j0("WebGLState:",A)}}function K8(){try{J.texSubImage3D(...arguments)}catch(A){j0("WebGLState:",A)}}function T0(){try{J.compressedTexSubImage2D(...arguments)}catch(A){j0("WebGLState:",A)}}function h0(){try{J.compressedTexSubImage3D(...arguments)}catch(A){j0("WebGLState:",A)}}function S8(){try{J.texStorage2D(...arguments)}catch(A){j0("WebGLState:",A)}}function _(){try{J.texStorage3D(...arguments)}catch(A){j0("WebGLState:",A)}}function L(){try{J.texImage2D(...arguments)}catch(A){j0("WebGLState:",A)}}function h(){try{J.texImage3D(...arguments)}catch(A){j0("WebGLState:",A)}}function e(A){if(E[A]!==void 0)return E[A];else return J.getParameter(A)}function r(A,n){if(E[A]!==n)J.pixelStorei(A,n),E[A]=n}function Z0(A){if(Q0.equals(A)===!1)J.scissor(A.x,A.y,A.z,A.w),Q0.copy(A)}function X0(A){if(k0.equals(A)===!1)J.viewport(A.x,A.y,A.z,A.w),k0.copy(A)}function m(A,n){let d=U.get(n);if(d===void 0)d=new WeakMap,U.set(n,d);let J0=d.get(A);if(J0===void 0)J0=J.getUniformBlockIndex(n,A.name),J.uniformBlockBinding(n,J0,J0),d.set(A,J0)}function s(A,n,d){let $0=U.get(n).get(A);if(X[$0]!==d)J.bindBufferBase(J.UNIFORM_BUFFER,$0,d),X[$0]=d}function H0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},t=null,W0={},q={},X={},N=new WeakMap,O=[],V=null,F=!1,R=null,z=null,w=null,D=null,C=null,P=null,M=null,B=new P0(0,0,0),j=0,p=!1,S=null,g=null,o=null,I=null,c=null,Q0.set(0,0,J.canvas.width,J.canvas.height),k0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:V0,disable:a0,bindFramebuffer:m0,drawBuffers:b0,useProgram:Y8,setBlending:N8,setMaterial:c8,setFlipSided:e8,setCullFace:F8,setLineWidth:T8,setPolygonOffset:n8,setScissorTest:s8,activeTexture:F6,bindTexture:y,unbindTexture:O6,compressedTexImage2D:r0,compressedTexImage3D:D8,texImage2D:L,texImage3D:h,pixelStorei:r,getParameter:e,updateUBOMapping:m,uniformBlockBinding:s,texStorage2D:S8,texStorage3D:_,texSubImage2D:E0,texSubImage3D:K8,compressedTexSubImage2D:T0,compressedTexSubImage3D:h0,scissor:Z0,viewport:X0,reset:H0}}function Kq(J,Q,W,$,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new S0,G=new WeakMap,E=new Set,q,N=new WeakMap,O=new Set,V=new FinalizationRegistry((_)=>O.delete(_)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function R(_,L){return F?new OffscreenCanvas(_,L):N9("canvas")}function z(_,L,h){let e=1,r=S8(_);if(r.width>h||r.height>h)e=h/Math.max(r.width,r.height);if(e<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Z0=Math.floor(e*r.width),X0=Math.floor(e*r.height);if(q===void 0)q=R(Z0,X0);let m=L?R(Z0,X0):q;return m.width=Z0,m.height=X0,m.getContext("2d").drawImage(_,0,0,Z0,X0),w0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+Z0+"x"+X0+")."),m}else{if("data"in _)w0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return _}return _}function w(_){return _.generateMipmaps}function D(_){J.generateMipmap(_)}function C(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(_,L,h,e,r,Z0=!1){if(_!==null){if(J[_]!==void 0)return J[_];w0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let X0;if(e){if(X0=Q.get("EXT_texture_norm16"),!X0)w0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let m=L;if(L===J.RED){if(h===J.FLOAT)m=J.R32F;if(h===J.HALF_FLOAT)m=J.R16F;if(h===J.UNSIGNED_BYTE)m=J.R8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.R16_EXT;if(h===J.SHORT&&X0)m=X0.R16_SNORM_EXT}if(L===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.R8UI;if(h===J.UNSIGNED_SHORT)m=J.R16UI;if(h===J.UNSIGNED_INT)m=J.R32UI;if(h===J.BYTE)m=J.R8I;if(h===J.SHORT)m=J.R16I;if(h===J.INT)m=J.R32I}if(L===J.RG){if(h===J.FLOAT)m=J.RG32F;if(h===J.HALF_FLOAT)m=J.RG16F;if(h===J.UNSIGNED_BYTE)m=J.RG8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.RG16_EXT;if(h===J.SHORT&&X0)m=X0.RG16_SNORM_EXT}if(L===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RG8UI;if(h===J.UNSIGNED_SHORT)m=J.RG16UI;if(h===J.UNSIGNED_INT)m=J.RG32UI;if(h===J.BYTE)m=J.RG8I;if(h===J.SHORT)m=J.RG16I;if(h===J.INT)m=J.RG32I}if(L===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RGB8UI;if(h===J.UNSIGNED_SHORT)m=J.RGB16UI;if(h===J.UNSIGNED_INT)m=J.RGB32UI;if(h===J.BYTE)m=J.RGB8I;if(h===J.SHORT)m=J.RGB16I;if(h===J.INT)m=J.RGB32I}if(L===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(h===J.UNSIGNED_INT)m=J.RGBA32UI;if(h===J.BYTE)m=J.RGBA8I;if(h===J.SHORT)m=J.RGBA16I;if(h===J.INT)m=J.RGBA32I}if(L===J.RGB){if(h===J.UNSIGNED_SHORT&&X0)m=X0.RGB16_EXT;if(h===J.SHORT&&X0)m=X0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(L===J.RGBA){let s=Z0?PW:p0.getTransfer(r);if(h===J.FLOAT)m=J.RGBA32F;if(h===J.HALF_FLOAT)m=J.RGBA16F;if(h===J.UNSIGNED_BYTE)m=s===$8?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.RGBA16_EXT;if(h===J.SHORT&&X0)m=X0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function M(_,L){let h;if(_){if(L===null||L===U7||L===x7)h=J.DEPTH24_STENCIL8;else if(L===s6)h=J.DEPTH32F_STENCIL8;else if(L===H1)h=J.DEPTH24_STENCIL8,w0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===U7||L===x7)h=J.DEPTH_COMPONENT24;else if(L===s6)h=J.DEPTH_COMPONENT32F;else if(L===H1)h=J.DEPTH_COMPONENT16;return h}function B(_,L){if(w(_)===!0||_.isFramebufferTexture&&_.minFilter!==V6&&_.minFilter!==b8)return Math.log2(Math.max(L.width,L.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return L.mipmaps.length;else return 1}function j(_){let L=new WeakRef(_);$.get(_).__ref=L,O.add(L),V.register(_,L,L)}function p(_){let L=$.get(_).__ref;if(L===void 0)return;O.delete(L),V.unregister(L)}function S(_){o(_.target)}function g(_){I(_.target)}function o(_){if(_.removeEventListener("dispose",S),p(_),a(_),_.isVideoTexture)G.delete(_);if(_.isHTMLTexture)E.delete(_)}function I(_){_.removeEventListener("dispose",g),p(_),K0(_)}function c(){for(let _ of O){let L=_.deref();if(L===void 0)continue;if(L.isRenderTarget===!0)I(L);else o(L)}O.clear(),E.clear()}function a(_){let L=$.get(_);if(L.__webglInit===void 0)return;let h=_.source,e=N.get(h);if(e){let r=e[L.__cacheKey];if(r.usedTimes--,r.usedTimes===0)x(_);if(Object.keys(e).length===0)N.delete(h)}$.remove(_)}function x(_){let L=$.get(_);J.deleteTexture(L.__webglTexture);let h=_.source,e=N.get(h);delete e[L.__cacheKey],H.memory.textures--}function K0(_){let L=$.get(_);if(L.__depthDisposeCallback)L.__depthDisposeCallback();let h=_.depthTexture;if(h&&h.renderTarget===_)o(h);if(_.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(L.__webglFramebuffer[r]))for(let Z0=0;Z0<L.__webglFramebuffer[r].length;Z0++)J.deleteFramebuffer(L.__webglFramebuffer[r][Z0]);else J.deleteFramebuffer(L.__webglFramebuffer[r]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[r])}else{if(Array.isArray(L.__webglFramebuffer))for(let r=0;r<L.__webglFramebuffer.length;r++)J.deleteFramebuffer(L.__webglFramebuffer[r]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let r=0;r<L.__webglColorRenderbuffer.length;r++)if(L.__webglColorRenderbuffer[r])J.deleteRenderbuffer(L.__webglColorRenderbuffer[r])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let e=_.textures;for(let r=0,Z0=e.length;r<Z0;r++){let X0=$.get(e[r]);if(X0.__webglTexture)J.deleteTexture(X0.__webglTexture),H.memory.textures--;$.remove(e[r])}$.remove(_)}let u=0;function t(){u=0}function W0(){return u}function D0(_){u=_}function i(){let _=u;if(_>=Z.maxTextures)w0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+Z.maxTextures);return u+=1,_}function Q0(_){let L=[];return L.push(_.wrapS),L.push(_.wrapT),L.push(_.wrapR||0),L.push(_.magFilter),L.push(_.minFilter),L.push(_.anisotropy),L.push(_.internalFormat),L.push(_.format),L.push(_.type),L.push(_.generateMipmaps),L.push(_.mipmapsAutoUpdate),L.push(_.premultiplyAlpha),L.push(_.flipY),L.push(_.unpackAlignment),L.push(_.colorSpace),L.join()}function k0(_,L){let h=$.get(_);if(_.isVideoTexture)T0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&h.__version!==_.version){let e=_.image;if(e===null)w0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)w0("WebGLRenderer: Texture marked for update but image is incomplete");else{c8(h,_,L);return}}else if(_.isExternalTexture)h.__webglTexture=_.sourceTexture?_.sourceTexture:null;W.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+L)}function I0(_,L){let h=$.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&h.__version!==_.version){c8(h,_,L);return}else if(_.isExternalTexture)h.__webglTexture=_.sourceTexture?_.sourceTexture:null;W.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+L)}function A0(_,L){let h=$.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&h.__version!==_.version){c8(h,_,L);return}W.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+L)}function V0(_,L){let h=$.get(_);if(_.version>0&&h.__version!==_.version){e8(h,_,L);return}W.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+L)}let a0={[V9]:J.REPEAT,[D9]:J.CLAMP_TO_EDGE,[qJ]:J.MIRRORED_REPEAT},m0={[V6]:J.NEAREST,[NJ]:J.NEAREST_MIPMAP_NEAREST,[b7]:J.NEAREST_MIPMAP_LINEAR,[b8]:J.LINEAR,[B9]:J.LINEAR_MIPMAP_NEAREST,[D6]:J.LINEAR_MIPMAP_LINEAR},b0={[V5]:J.NEVER,[TW]:J.ALWAYS,[D5]:J.LESS,[IW]:J.LEQUAL,[B5]:J.EQUAL,[AW]:J.GEQUAL,[z5]:J.GREATER,[w5]:J.NOTEQUAL};function Y8(_,L){if(L.type===s6&&Q.has("OES_texture_float_linear")===!1&&(L.magFilter===b8||L.magFilter===B9||L.magFilter===b7||L.magFilter===D6||L.minFilter===b8||L.minFilter===B9||L.minFilter===b7||L.minFilter===D6))w0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(_,J.TEXTURE_WRAP_S,a0[L.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,a0[L.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,a0[L.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,m0[L.magFilter]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,m0[L.minFilter]),L.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,b0[L.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===V6)return;if(L.minFilter!==b7&&L.minFilter!==D6)return;if(L.type===s6&&Q.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||$.get(L).__currentAnisotropy){let h=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,Z.getMaxAnisotropy())),$.get(L).__currentAnisotropy=L.anisotropy}}}function n0(_,L){let h=!1;if(_.__webglInit===void 0)_.__webglInit=!0,L.addEventListener("dispose",S),j(L);let e=L.source,r=N.get(e);if(r===void 0)r={},N.set(e,r);let Z0=Q0(L);if(Z0!==_.__cacheKey){if(r[Z0]===void 0)r[Z0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,h=!0;r[Z0].usedTimes++;let X0=r[_.__cacheKey];if(X0!==void 0){if(r[_.__cacheKey].usedTimes--,X0.usedTimes===0)x(L)}_.__cacheKey=Z0,_.__webglTexture=r[Z0].texture}return h}function q8(_,L,h){return Math.floor(Math.floor(_/h)/L)}function N8(_,L,h,e){let Z0=_.updateRanges;if(Z0.length===0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,L.width,L.height,h,e,L.data);else{Z0.sort((A,n)=>A.start-n.start);let X0=0;for(let A=1;A<Z0.length;A++){let n=Z0[X0],d=Z0[A],J0=n.start+n.count,$0=q8(d.start,L.width,4),G0=q8(n.start,L.width,4);if(d.start<=J0+1&&$0===G0&&q8(d.start+d.count-1,L.width,4)===$0)n.count=Math.max(n.count,d.start+d.count-n.start);else++X0,Z0[X0]=d}Z0.length=X0+1;let m=W.getParameter(J.UNPACK_ROW_LENGTH),s=W.getParameter(J.UNPACK_SKIP_PIXELS),H0=W.getParameter(J.UNPACK_SKIP_ROWS);W.pixelStorei(J.UNPACK_ROW_LENGTH,L.width);for(let A=0,n=Z0.length;A<n;A++){let d=Z0[A],J0=Math.floor(d.start/4),$0=Math.ceil(d.count/4),G0=J0%L.width,_0=Math.floor(J0/L.width),z0=$0,N0=1;W.pixelStorei(J.UNPACK_SKIP_PIXELS,G0),W.pixelStorei(J.UNPACK_SKIP_ROWS,_0),W.texSubImage2D(J.TEXTURE_2D,0,G0,_0,z0,1,h,e,L.data)}_.clearUpdateRanges(),W.pixelStorei(J.UNPACK_ROW_LENGTH,m),W.pixelStorei(J.UNPACK_SKIP_PIXELS,s),W.pixelStorei(J.UNPACK_SKIP_ROWS,H0)}}function c8(_,L,h){let e=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)e=J.TEXTURE_3D;let r=n0(_,L),Z0=L.source;W.bindTexture(e,_.__webglTexture,J.TEXTURE0+h);let X0=$.get(Z0);if(Z0.version!==X0.__version||r===!0){if(W.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let N0=p0.getPrimaries(p0.workingColorSpace),C0=L.colorSpace===p7?null:p0.getPrimaries(L.colorSpace),x0=L.colorSpace===p7||N0===C0?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,x0)}W.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment);let s=z(L.image,!1,Z.maxTextureSize);s=h0(L,s);let H0=K.convert(L.format,L.colorSpace),A=K.convert(L.type),n=P(L.internalFormat,H0,A,L.normalized,L.colorSpace,L.isVideoTexture);Y8(e,L);let d,J0=L.mipmaps,$0=L.isVideoTexture!==!0,G0=X0.__version===void 0||r===!0,_0=Z0.dataReady,z0=B(L,s);if(L.isDepthTexture){if(n=M(L.format===G7,L.type),G0)if($0)W.texStorage2D(J.TEXTURE_2D,1,n,s.width,s.height);else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,A,null)}else if(L.isDataTexture)if(J0.length>0){if($0&&G0)W.texStorage2D(J.TEXTURE_2D,z0,n,J0[0].width,J0[0].height);for(let N0=0,C0=J0.length;N0<C0;N0++)if(d=J0[N0],$0){if(_0)W.texSubImage2D(J.TEXTURE_2D,N0,0,0,d.width,d.height,H0,A,d.data)}else W.texImage2D(J.TEXTURE_2D,N0,n,d.width,d.height,0,H0,A,d.data);L.generateMipmaps=!1}else if($0){if(G0)W.texStorage2D(J.TEXTURE_2D,z0,n,s.width,s.height);if(_0)N8(L,s,H0,A)}else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,A,s.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if($0&&G0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,n,J0[0].width,J0[0].height,s.depth);for(let N0=0,C0=J0.length;N0<C0;N0++)if(d=J0[N0],L.format!==i6)if(H0!==null)if($0){if(_0)if(L.layerUpdates.size>0){let x0=Q$(d.width,d.height,L.format,L.type);for(let F0 of L.layerUpdates){let t0=d.data.subarray(F0*x0/d.data.BYTES_PER_ELEMENT,(F0+1)*x0/d.data.BYTES_PER_ELEMENT);W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,F0,d.width,d.height,1,H0,t0)}}else W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,d.width,d.height,s.depth,H0,d.data)}else W.compressedTexImage3D(J.TEXTURE_2D_ARRAY,N0,n,d.width,d.height,s.depth,0,d.data,0,0);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(_0)W.texSubImage3D(J.TEXTURE_2D_ARRAY,N0,0,0,0,d.width,d.height,s.depth,H0,A,d.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,N0,n,d.width,d.height,s.depth,0,H0,A,d.data);if(L.layerUpdates.size>0)L.clearLayerUpdates()}else{if($0&&G0)W.texStorage2D(J.TEXTURE_2D,z0,n,J0[0].width,J0[0].height);for(let N0=0,C0=J0.length;N0<C0;N0++)if(d=J0[N0],L.format!==i6)if(H0!==null)if($0){if(_0)W.compressedTexSubImage2D(J.TEXTURE_2D,N0,0,0,d.width,d.height,H0,d.data)}else W.compressedTexImage2D(J.TEXTURE_2D,N0,n,d.width,d.height,0,d.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(_0)W.texSubImage2D(J.TEXTURE_2D,N0,0,0,d.width,d.height,H0,A,d.data)}else W.texImage2D(J.TEXTURE_2D,N0,n,d.width,d.height,0,H0,A,d.data)}else if(L.isDataArrayTexture)if($0){if(G0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,n,s.width,s.height,s.depth);if(_0)if(L.layerUpdates.size>0){let N0=Q$(s.width,s.height,L.format,L.type);for(let C0 of L.layerUpdates){let x0=s.data.subarray(C0*N0/s.data.BYTES_PER_ELEMENT,(C0+1)*N0/s.data.BYTES_PER_ELEMENT);W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,C0,s.width,s.height,1,H0,A,x0)}L.clearLayerUpdates()}else W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,H0,A,s.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,0,n,s.width,s.height,s.depth,0,H0,A,s.data);else if(L.isData3DTexture)if($0){if(G0)W.texStorage3D(J.TEXTURE_3D,z0,n,s.width,s.height,s.depth);if(_0)W.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,H0,A,s.data)}else W.texImage3D(J.TEXTURE_3D,0,n,s.width,s.height,s.depth,0,H0,A,s.data);else if(L.isFramebufferTexture){if(G0)if($0)W.texStorage2D(J.TEXTURE_2D,z0,n,s.width,s.height);else{let{width:N0,height:C0}=s;for(let x0=0;x0<z0;x0++)W.texImage2D(J.TEXTURE_2D,x0,n,N0,C0,0,H0,A,null),N0>>=1,C0>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in J){let N0=J.canvas;if(!N0.hasAttribute("layoutsubtree"))N0.setAttribute("layoutsubtree","true");if(s.parentNode!==N0){N0.appendChild(s),E.add(L),N0.onpaint=(C0)=>{let x0=C0.changedElements;for(let F0 of E)if(x0.includes(F0.image))F0.needsUpdate=!0},N0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,s);else{let{RGBA:x0,RGBA:F0,UNSIGNED_BYTE:t0}=J;J.texElementImage2D(J.TEXTURE_2D,0,x0,F0,t0,s)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if($0&&G0){let N0=S8(J0[0]);W.texStorage2D(J.TEXTURE_2D,z0,n,N0.width,N0.height)}for(let N0=0,C0=J0.length;N0<C0;N0++)if(d=J0[N0],$0){if(_0)W.texSubImage2D(J.TEXTURE_2D,N0,0,0,H0,A,d)}else W.texImage2D(J.TEXTURE_2D,N0,n,H0,A,d);L.generateMipmaps=!1}else if($0){if(G0){let N0=S8(s);W.texStorage2D(J.TEXTURE_2D,z0,n,N0.width,N0.height)}if(_0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,H0,A,s)}else W.texImage2D(J.TEXTURE_2D,0,n,H0,A,s);if(w(L)&&L.mipmapsAutoUpdate===!0)D(e);if(X0.__version=Z0.version,L.onUpdate)L.onUpdate(L)}_.__version=L.version}function e8(_,L,h){if(L.image.length!==6)return;let e=n0(_,L),r=L.source;W.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+h);let Z0=$.get(r);if(r.version!==Z0.__version||e===!0){W.activeTexture(J.TEXTURE0+h);let X0=p0.getPrimaries(p0.workingColorSpace),m=L.colorSpace===p7?null:p0.getPrimaries(L.colorSpace),s=L.colorSpace===p7||X0===m?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),W.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let H0=L.isCompressedTexture||L.image[0].isCompressedTexture,A=L.image[0]&&L.image[0].isDataTexture,n=[];for(let F0=0;F0<6;F0++){if(!H0&&!A)n[F0]=z(L.image[F0],!0,Z.maxCubemapSize);else n[F0]=A?L.image[F0].image:L.image[F0];n[F0]=h0(L,n[F0])}let d=n[0],J0=K.convert(L.format,L.colorSpace),$0=K.convert(L.type),G0=P(L.internalFormat,J0,$0,L.normalized,L.colorSpace),_0=L.isVideoTexture!==!0,z0=Z0.__version===void 0||e===!0,N0=r.dataReady,C0=B(L,d);Y8(J.TEXTURE_CUBE_MAP,L);let x0;if(L.isDepthTexture){if(G0=M(L.format===G7,L.type),z0)if(_0)W.texStorage2D(J.TEXTURE_CUBE_MAP,1,G0,d.width,d.height);else for(let F0=0;F0<6;F0++)W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,G0,d.width,d.height,0,J0,$0,null)}else if(H0){if(_0&&z0)W.texStorage2D(J.TEXTURE_CUBE_MAP,C0,G0,d.width,d.height);for(let F0=0;F0<6;F0++){x0=n[F0].mipmaps;for(let t0=0;t0<x0.length;t0++){let B8=x0[t0];if(L.format!==i6)if(J0!==null)if(_0){if(N0)W.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0,0,0,B8.width,B8.height,J0,B8.data)}else W.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0,G0,B8.width,B8.height,0,B8.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_0){if(N0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0,0,0,B8.width,B8.height,J0,$0,B8.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0,G0,B8.width,B8.height,0,J0,$0,B8.data)}}}else{if(x0=L.mipmaps,_0&&z0){if(x0.length>0)C0++;let F0=S8(n[0]);W.texStorage2D(J.TEXTURE_CUBE_MAP,C0,G0,F0.width,F0.height)}for(let F0=0;F0<6;F0++)if(A){if(_0){if(N0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,n[F0].width,n[F0].height,J0,$0,n[F0].data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,G0,n[F0].width,n[F0].height,0,J0,$0,n[F0].data);for(let t0=0;t0<x0.length;t0++){let x6=x0[t0].image[F0].image;if(_0){if(N0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0+1,0,0,x6.width,x6.height,J0,$0,x6.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0+1,G0,x6.width,x6.height,0,J0,$0,x6.data)}}else{if(_0){if(N0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,0,0,J0,$0,n[F0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,0,G0,J0,$0,n[F0]);for(let t0=0;t0<x0.length;t0++){let B8=x0[t0];if(_0){if(N0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0+1,0,0,J0,$0,B8.image[F0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+F0,t0+1,G0,J0,$0,B8.image[F0])}}}if(w(L)&&L.mipmapsAutoUpdate===!0)D(J.TEXTURE_CUBE_MAP);if(Z0.__version=r.version,L.onUpdate)L.onUpdate(L)}_.__version=L.version}function F8(_,L,h,e,r,Z0){let X0=K.convert(h.format,h.colorSpace),m=K.convert(h.type),s=P(h.internalFormat,X0,m,h.normalized,h.colorSpace),H0=$.get(L),A=$.get(h);if(A.__renderTarget=L,!H0.__hasExternalTextures){let n=Math.max(1,L.width>>Z0),d=Math.max(1,L.height>>Z0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)W.texImage3D(r,Z0,s,n,d,L.depth,0,X0,m,null);else W.texImage2D(r,Z0,s,n,d,0,X0,m,null)}if(W.bindFramebuffer(J.FRAMEBUFFER,_),K8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,r,A.__webglTexture,0,E0(L));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,r,A.__webglTexture,Z0);W.bindFramebuffer(J.FRAMEBUFFER,null)}function T8(_,L,h){if(J.bindRenderbuffer(J.RENDERBUFFER,_),L.depthBuffer){let e=L.depthTexture,r=e&&e.isDepthTexture?e.type:null,Z0=M(L.stencilBuffer,r),X0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(K8(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),Z0,L.width,L.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),Z0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,X0,J.RENDERBUFFER,_)}else{let e=L.textures;for(let r=0;r<e.length;r++){let Z0=e[r],X0=K.convert(Z0.format,Z0.colorSpace),m=K.convert(Z0.type),s=P(Z0.internalFormat,X0,m,Z0.normalized,Z0.colorSpace);if(K8(L))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(L),s,L.width,L.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(L),s,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,s,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function n8(_,L,h){let e=L.isWebGLCubeRenderTarget===!0;if(W.bindFramebuffer(J.FRAMEBUFFER,_),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=$.get(L.depthTexture);r.__renderTarget=L;let Z0=e?L.depthTexture.image[0]:L.depthTexture.image;if(!r.__webglTexture||Z0.width!==L.width||Z0.height!==L.height)Z0.width=L.width,Z0.height=L.height,L.depthTexture.needsUpdate=!0;if(e)V0(L.depthTexture,0);else k0(L.depthTexture,0);let X0=r.__webglTexture,m=E0(L),s=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,H0=L.depthTexture.format===G7?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(L.depthTexture.format===z9)if(K8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,X0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,X0,0);else if(L.depthTexture.format===G7)if(K8(L))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,X0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,X0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function s8(_){let L=$.get(_),h=_.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==_.depthTexture){let e=_.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(e){let r=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,e.removeEventListener("dispose",r)};e.addEventListener("dispose",r),L.__depthDisposeCallback=r}L.__boundDepthTexture=e}if(_.depthTexture&&!L.__autoAllocateDepthBuffer)if(h)for(let e=0;e<6;e++)n8(L.__webglFramebuffer[e],_,e);else if(_.texture.mipmaps.length>0)n8(L.__webglFramebuffer[0],_,0);else n8(L.__webglFramebuffer,_,0);else if(h){L.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(W.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[e]),L.__webglDepthbuffer[e]===void 0)L.__webglDepthbuffer[e]=J.createRenderbuffer(),T8(L.__webglDepthbuffer[e],_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=L.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}else{if(_.texture.mipmaps.length>0)W.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[0]);else W.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer);if(L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),T8(L.__webglDepthbuffer,_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}W.bindFramebuffer(J.FRAMEBUFFER,null)}function F6(_,L,h){let e=$.get(_);if(L!==void 0)F8(e.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)s8(_)}function y(_){let L=_.texture,h=$.get(_),e=$.get(L);_.addEventListener("dispose",g),j(_);let r=_.textures,Z0=_.isWebGLCubeRenderTarget===!0,X0=r.length>1;if(!X0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=L.version,H.memory.textures++}if(Z0){h.__webglFramebuffer=[];for(let m=0;m<6;m++)if(L.mipmaps.length>0){h.__webglFramebuffer[m]=[];for(let s=0;s<L.mipmaps.length;s++)h.__webglFramebuffer[m][s]=J.createFramebuffer()}else h.__webglFramebuffer[m]=J.createFramebuffer()}else{if(L.mipmaps.length>0){h.__webglFramebuffer=[];for(let m=0;m<L.mipmaps.length;m++)h.__webglFramebuffer[m]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(X0)for(let m=0,s=r.length;m<s;m++){let H0=$.get(r[m]);if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture(),H.memory.textures++}if(_.samples>0&&K8(_)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],W.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let m=0;m<r.length;m++){let s=r[m];h.__webglColorRenderbuffer[m]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[m]);let H0=K.convert(s.format,s.colorSpace),A=K.convert(s.type),n=P(s.internalFormat,H0,A,s.normalized,s.colorSpace,_.isXRRenderTarget===!0),d=E0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,d,n,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+m,J.RENDERBUFFER,h.__webglColorRenderbuffer[m])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),T8(h.__webglDepthRenderbuffer,_,!0);W.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Z0){W.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),Y8(J.TEXTURE_CUBE_MAP,L);for(let m=0;m<6;m++)if(L.mipmaps.length>0)for(let s=0;s<L.mipmaps.length;s++)F8(h.__webglFramebuffer[m][s],_,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,s);else F8(h.__webglFramebuffer[m],_,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,0);if(w(L))D(J.TEXTURE_CUBE_MAP);else if(L.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);W.unbindTexture()}else if(X0){for(let m=0,s=r.length;m<s;m++){let H0=r[m],A=$.get(H0),n=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)n=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(n,A.__webglTexture),Y8(n,H0),F8(h.__webglFramebuffer,_,H0,J.COLOR_ATTACHMENT0+m,n,0),w(H0))D(n)}W.unbindTexture()}else{let m=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)m=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(m,e.__webglTexture),Y8(m,L),L.mipmaps.length>0)for(let s=0;s<L.mipmaps.length;s++)F8(h.__webglFramebuffer[s],_,L,J.COLOR_ATTACHMENT0,m,s);else F8(h.__webglFramebuffer,_,L,J.COLOR_ATTACHMENT0,m,0);if(w(L))D(m);else if(L.mipmaps.length>0)J.texParameteri(m,J.TEXTURE_MAX_LEVEL,L.mipmaps.length-1);W.unbindTexture()}if(_.depthBuffer)s8(_)}function O6(_){let L=_.textures;for(let h=0,e=L.length;h<e;h++){let r=L[h];if(w(r)&&r.mipmapsAutoUpdate===!0){let Z0=C(_),X0=$.get(r).__webglTexture;W.bindTexture(Z0,X0),D(Z0),W.unbindTexture()}}}let r0=[];function D8(_){if(_.samples>0){if(K8(_)===!1){let{textures:L,width:h,height:e}=_,r=J.COLOR_BUFFER_BIT,Z0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=$.get(_),m=L.length>1;if(m)for(let H0=0;H0<L.length;H0++)W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,null),W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,null,0);if(W.bindFramebuffer(J.READ_FRAMEBUFFER,X0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer[0]);else W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer);for(let H0=0;H0<L.length;H0++){if(_.resolveDepthBuffer){if(_.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(m){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[H0]);let A=$.get(L[H0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,A,0)}if(J.blitFramebuffer(0,0,h,e,0,0,h,e,r,J.NEAREST),X===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+H0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)r0.push(Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if(W.bindFramebuffer(J.READ_FRAMEBUFFER,null),W.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),m)for(let H0=0;H0<L.length;H0++){W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[H0]);let A=$.get(L[H0]).__webglTexture;W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,A,0)}W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&X){let L=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function E0(_){return Math.min(Z.maxSamples,_.samples)}function K8(_){let L=$.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function T0(_){let L=H.render.frame;if(G.get(_)!==L)G.set(_,L),_.update()}function h0(_,L){let{colorSpace:h,format:e,type:r}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return L;if(h!==Z6&&h!==p7)if(p0.getTransfer(h)===$8){if(e!==i6||r!==B6)w0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else j0("WebGLTextures: Unsupported texture color space:",h);return L}function S8(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)U.width=_.naturalWidth||_.width,U.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)U.width=_.displayWidth,U.height=_.displayHeight;else U.width=_.width,U.height=_.height;return U}this.allocateTextureUnit=i,this.resetTextureUnits=t,this.getTextureUnits=W0,this.setTextureUnits=D0,this.setTexture2D=k0,this.setTexture2DArray=I0,this.setTexture3D=A0,this.setTextureCube=V0,this.rebindTextures=F6,this.setupRenderTarget=y,this.updateRenderTargetMipmap=O6,this.updateMultisampleRenderTarget=D8,this.setupDepthRenderbuffer=s8,this.setupFrameBufferTexture=F8,this.useMultisampledRTT=K8,this.dispose=c}function Hq(J,Q){function W($,Z=p7){let K,H=p0.getTransfer(Z);if($===B6)return J.UNSIGNED_BYTE;if($===dQ)return J.UNSIGNED_SHORT_4_4_4_4;if($===uQ)return J.UNSIGNED_SHORT_5_5_5_1;if($===F5)return J.UNSIGNED_INT_5_9_9_9_REV;if($===O5)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===q5)return J.BYTE;if($===N5)return J.SHORT;if($===H1)return J.UNSIGNED_SHORT;if($===mQ)return J.INT;if($===U7)return J.UNSIGNED_INT;if($===s6)return J.FLOAT;if($===P6)return J.HALF_FLOAT;if($===R5)return J.ALPHA;if($===M5)return J.RGB;if($===i6)return J.RGBA;if($===z9)return J.DEPTH_COMPONENT;if($===G7)return J.DEPTH_STENCIL;if($===L5)return J.RED;if($===cQ)return J.RED_INTEGER;if($===g7)return J.RG;if($===nQ)return J.RG_INTEGER;if($===sQ)return J.RGBA_INTEGER;if($===FJ||$===OJ||$===RJ||$===MJ)if(H===$8)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if($===FJ)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===OJ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===RJ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===MJ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if($===FJ)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===OJ)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===RJ)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===MJ)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===iQ||$===oQ||$===aQ||$===rQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if($===iQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===oQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===aQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===rQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===tQ||$===eQ||$===JW||$===QW||$===WW||$===LJ||$===$W)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if($===tQ||$===eQ)return H===$8?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if($===JW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if($===QW)return K.COMPRESSED_R11_EAC;if($===WW)return K.COMPRESSED_SIGNED_R11_EAC;if($===LJ)return K.COMPRESSED_RG11_EAC;if($===$W)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===ZW||$===KW||$===HW||$===YW||$===XW||$===UW||$===GW||$===EW||$===qW||$===NW||$===FW||$===OW||$===RW||$===MW)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if($===ZW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===KW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===HW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===YW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===XW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===UW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===GW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===EW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===qW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===NW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===FW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===OW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===RW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===MW)return H===$8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===LW||$===kW||$===VW)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if($===LW)return H===$8?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===kW)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===VW)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===DW||$===BW||$===kJ||$===zW)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if($===DW)return K.COMPRESSED_RED_RGTC1_EXT;if($===BW)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===kJ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===zW)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===x7)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:W}}var Yq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xq=`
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

}`;class BK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let W=new fJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=W}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,W=new E6({vertexShader:Yq,fragmentShader:Xq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new C8(new o6(20,20),W)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zK extends I6{constructor(J,Q){super();let W=this,$=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,G=null,E=null,q=null,N=null,O=typeof XRWebGLBinding<"u",V=new BK,F={},R=Q.getContextAttributes(),z=null,w=null,D=[],C=[],P=new S0,M=null,B=null,j=new _8;j.viewport=new J8;let p=new _8;p.viewport=new J8;let S=[j,p],g=new aW,o=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Q0=D[i];if(Q0===void 0)Q0=new U1,D[i]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(i){let Q0=D[i];if(Q0===void 0)Q0=new U1,D[i]=Q0;return Q0.getGripSpace()},this.getHand=function(i){let Q0=D[i];if(Q0===void 0)Q0=new U1,D[i]=Q0;return Q0.getHandSpace()};function c(i){let Q0=C.indexOf(i.inputSource);if(Q0===-1)return;let k0=D[Q0];if(k0!==void 0)k0.update(i.inputSource,i.frame,X||K),k0.dispatchEvent({type:i.type,data:i.inputSource})}function a(){$.removeEventListener("select",c),$.removeEventListener("selectstart",c),$.removeEventListener("selectend",c),$.removeEventListener("squeeze",c),$.removeEventListener("squeezestart",c),$.removeEventListener("squeezeend",c),$.removeEventListener("end",a),$.removeEventListener("inputsourceschange",x);for(let i=0;i<D.length;i++){let Q0=C[i];if(Q0===null)continue;C[i]=null,D[i].disconnect(Q0)}o=null,I=null,V.reset();for(let i in F)delete F[i];if(J.setRenderTarget(z),q=null,E=null,G=null,$=null,w=null,D0.stop(),W.isPresenting=!1,J.setPixelRatio(M),J.setSize(P.width,P.height,!1),B!==null){let i=B.camera;i.fov=B.fov,i.zoom=B.zoom,i.updateProjectionMatrix(),B=null}W.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,W.isPresenting===!0)w0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(H=i,W.isPresenting===!0)w0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(i){X=i},this.getBaseLayer=function(){return E!==null?E:q},this.getBinding=function(){if(G===null&&O)G=new XRWebGLBinding($,Q);return G},this.getFrame=function(){return N},this.getSession=function(){return $},this.setSession=async function(i){if($=i,$!==null){if(z=J.getRenderTarget(),$.addEventListener("select",c),$.addEventListener("selectstart",c),$.addEventListener("selectend",c),$.addEventListener("squeeze",c),$.addEventListener("squeezestart",c),$.addEventListener("squeezeend",c),$.addEventListener("end",a),$.addEventListener("inputsourceschange",x),R.xrCompatible!==!0)await Q.makeXRCompatible();if(M=J.getPixelRatio(),J.getSize(P),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let k0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer($,Q,k0),$.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),w=new U6(q.framebufferWidth,q.framebufferHeight,{format:i6,type:B6,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}else{let k0=null,I0=null,A0=null;if(R.depth)A0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,k0=R.stencil?G7:z9,I0=R.stencil?x7:U7;let V0={colorFormat:Q.RGBA8,depthFormat:A0,scaleFactor:Z};G=this.getBinding(),E=G.createProjectionLayer(V0),$.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),w=new U6(E.textureWidth,E.textureHeight,{format:i6,type:B6,depthTexture:new E7(E.textureWidth,E.textureHeight,I0,void 0,void 0,void 0,void 0,void 0,void 0,k0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await $.requestReferenceSpace(H),D0.setContext($),D0.start(),W.isPresenting=!0,W.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function x(i){for(let Q0=0;Q0<i.removed.length;Q0++){let k0=i.removed[Q0],I0=C.indexOf(k0);if(I0>=0)C[I0]=null,D[I0].disconnect(k0)}for(let Q0=0;Q0<i.added.length;Q0++){let k0=i.added[Q0],I0=C.indexOf(k0);if(I0===-1){for(let V0=0;V0<D.length;V0++)if(V0>=C.length){C.push(k0),I0=V0;break}else if(C[V0]===null){C[V0]=k0,I0=V0;break}if(I0===-1)break}let A0=D[I0];if(A0)A0.connect(k0)}}function K0(i,Q0){if(Q0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Q0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if($===null)return;let{near:Q0,far:k0}=i;if(V.texture!==null){if(V.depthNear>0)Q0=V.depthNear;if(V.depthFar>0)k0=V.depthFar}if(g.near=p.near=j.near=Q0,g.far=p.far=j.far=k0,o!==g.near||I!==g.far)$.updateRenderState({depthNear:g.near,depthFar:g.far}),o=g.near,I=g.far;g.layers.mask=i.layers.mask|6,j.layers.mask=g.layers.mask&-5,p.layers.mask=g.layers.mask&-3;let I0=i.parent,A0=g.cameras;K0(g,I0);for(let V0=0;V0<A0.length;V0++)K0(A0[V0],I0);if(g.projectionMatrix.copy(j.projectionMatrix),g.projectionMatrixInverse.copy(j.projectionMatrixInverse),B===null&&i.isPerspectiveCamera)B={camera:i,fov:i.fov,zoom:i.zoom};u(i,g,I0)};function u(i,Q0,k0){if(k0===null)i.matrix.copy(Q0.matrixWorld);else i.matrix.copy(k0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Q0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Q0.projectionMatrix),i.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=v7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(E===null&&q===null)return;return Y},this.setFoveation=function(i){if(Y=i,E!==null)E.fixedFoveation=i;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=i},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(g)},this.getCameraTexture=function(i){return F[i]};let t=null;function W0(i,Q0){if(U=Q0.getViewerPose(X||K),N=Q0,U!==null){let k0=U.views;if(q!==null)J.setRenderTargetFramebuffer(w,q.framebuffer),J.setRenderTarget(w);let I0=!1;if(k0.length!==g.cameras.length)g.cameras.length=0,I0=!0;for(let m0=0;m0<k0.length;m0++){let b0=k0[m0],Y8=null;if(q!==null)Y8=q.getViewport(b0);else{let q8=G.getViewSubImage(E,b0);if(Y8=q8.viewport,m0===0)J.setRenderTargetTextures(w,q8.colorTexture,q8.depthStencilTexture),J.setRenderTarget(w)}let n0=S[m0];if(n0===void 0)n0=new _8,n0.layers.enable(m0),n0.viewport=new J8,S[m0]=n0;if(n0.matrix.fromArray(b0.transform.matrix),n0.matrix.decompose(n0.position,n0.quaternion,n0.scale),n0.projectionMatrix.fromArray(b0.projectionMatrix),n0.projectionMatrixInverse.copy(n0.projectionMatrix).invert(),n0.viewport.set(Y8.x,Y8.y,Y8.width,Y8.height),m0===0)g.matrix.copy(n0.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(I0===!0)g.cameras.push(n0)}let A0=$.enabledFeatures;if(A0&&A0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&O){G=W.getBinding();let m0=G.getDepthInformation(k0[0]);if(m0&&m0.isValid&&m0.texture)V.init(m0,$.renderState)}if(A0&&A0.includes("camera-access")&&O){J.state.unbindTexture(),G=W.getBinding();for(let m0=0;m0<k0.length;m0++){let b0=k0[m0].camera;if(b0){let Y8=F[b0];if(!Y8)Y8=new fJ,F[b0]=Y8;let n0=G.getCameraImage(b0);Y8.sourceTexture=n0}}}}for(let k0=0;k0<D.length;k0++){let I0=C[k0],A0=D[k0];if(I0!==null&&A0!==void 0)A0.update(I0,Q0,X||K)}if(t)t(i,Q0);if(Q0.detectedPlanes)W.dispatchEvent({type:"planesdetected",data:Q0});N=null}let D0=new YK;D0.setAnimationLoop(W0),this.setAnimationLoop=function(i){t=i},this.dispose=function(){}}}var Uq=new v0,wK=new y0;wK.set(-1,0,0,0,1,0,0,0,1);function Gq(J,Q){function W(F,R){if(F.matrixAutoUpdate===!0)F.updateMatrix();R.value.copy(F.matrix)}function $(F,R){if(R.color.getRGB(F.fogColor.value,pW(J)),R.isFog)F.fogNear.value=R.near,F.fogFar.value=R.far;else if(R.isFogExp2)F.fogDensity.value=R.density}function Z(F,R,z,w,D){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(F,R);else if(R.isMeshLambertMaterial){if(K(F,R),R.envMap)F.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(F,R),E(F,R);else if(R.isMeshPhongMaterial){if(K(F,R),G(F,R),R.envMap)F.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(F,R),q(F,R),R.isMeshPhysicalMaterial)N(F,R,D)}else if(R.isMeshMatcapMaterial)K(F,R),O(F,R);else if(R.isMeshDepthMaterial)K(F,R);else if(R.isMeshDistanceMaterial)K(F,R),V(F,R);else if(R.isMeshNormalMaterial)K(F,R);else if(R.isLineBasicMaterial){if(H(F,R),R.isLineDashedMaterial)Y(F,R)}else if(R.isPointsMaterial)X(F,R,z,w);else if(R.isSpriteMaterial)U(F,R);else if(R.isShadowMaterial)F.color.value.copy(R.color),F.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(F,R){if(F.opacity.value=R.opacity,R.color)F.diffuse.value.copy(R.color);if(R.emissive)F.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)F.map.value=R.map,W(R.map,F.mapTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,W(R.alphaMap,F.alphaMapTransform);if(R.bumpMap){if(F.bumpMap.value=R.bumpMap,W(R.bumpMap,F.bumpMapTransform),F.bumpScale.value=R.bumpScale,R.side===f8)F.bumpScale.value*=-1}if(R.normalMap){if(F.normalMap.value=R.normalMap,W(R.normalMap,F.normalMapTransform),F.normalScale.value.copy(R.normalScale),R.side===f8)F.normalScale.value.negate()}if(R.displacementMap)F.displacementMap.value=R.displacementMap,W(R.displacementMap,F.displacementMapTransform),F.displacementScale.value=R.displacementScale,F.displacementBias.value=R.displacementBias;if(R.emissiveMap)F.emissiveMap.value=R.emissiveMap,W(R.emissiveMap,F.emissiveMapTransform);if(R.specularMap)F.specularMap.value=R.specularMap,W(R.specularMap,F.specularMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest;let z=Q.get(R),w=z.envMap,D=z.envMapRotation;if(w){if(F.envMap.value=w,F.envMapRotation.value.setFromMatrix4(Uq.makeRotationFromEuler(D)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(wK);F.reflectivity.value=R.reflectivity,F.ior.value=R.ior,F.refractionRatio.value=R.refractionRatio}if(R.lightMap)F.lightMap.value=R.lightMap,F.lightMapIntensity.value=R.lightMapIntensity,W(R.lightMap,F.lightMapTransform);if(R.aoMap)F.aoMap.value=R.aoMap,F.aoMapIntensity.value=R.aoMapIntensity,W(R.aoMap,F.aoMapTransform)}function H(F,R){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,R.map)F.map.value=R.map,W(R.map,F.mapTransform)}function Y(F,R){F.dashSize.value=R.dashSize,F.totalSize.value=R.dashSize+R.gapSize,F.scale.value=R.scale}function X(F,R,z,w){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,F.size.value=R.size*z,F.scale.value=w*0.5,R.map)F.map.value=R.map,W(R.map,F.uvTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,W(R.alphaMap,F.alphaMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest}function U(F,R){if(F.diffuse.value.copy(R.color),F.opacity.value=R.opacity,F.rotation.value=R.rotation,R.map)F.map.value=R.map,W(R.map,F.mapTransform);if(R.alphaMap)F.alphaMap.value=R.alphaMap,W(R.alphaMap,F.alphaMapTransform);if(R.alphaTest>0)F.alphaTest.value=R.alphaTest}function G(F,R){F.specular.value.copy(R.specular),F.shininess.value=Math.max(R.shininess,0.0001)}function E(F,R){if(R.gradientMap)F.gradientMap.value=R.gradientMap}function q(F,R){if(F.metalness.value=R.metalness,R.metalnessMap)F.metalnessMap.value=R.metalnessMap,W(R.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=R.roughness,R.roughnessMap)F.roughnessMap.value=R.roughnessMap,W(R.roughnessMap,F.roughnessMapTransform);if(R.envMap)F.envMapIntensity.value=R.envMapIntensity}function N(F,R,z){if(F.ior.value=R.ior,R.diffuseRoughness>0){if(F.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)F.diffuseRoughnessMap.value=R.diffuseRoughnessMap,W(R.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(R.sheen>0){if(F.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),F.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)F.sheenColorMap.value=R.sheenColorMap,W(R.sheenColorMap,F.sheenColorMapTransform);if(R.sheenRoughnessMap)F.sheenRoughnessMap.value=R.sheenRoughnessMap,W(R.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(F.clearcoat.value=R.clearcoat,F.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)F.clearcoatMap.value=R.clearcoatMap,W(R.clearcoatMap,F.clearcoatMapTransform);if(R.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,W(R.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(F.clearcoatNormalMap.value=R.clearcoatNormalMap,W(R.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===f8)F.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)F.dispersion.value=R.dispersion;if(R.retroreflectivity>0)F.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(F.iridescence.value=R.iridescence,F.iridescenceIOR.value=R.iridescenceIOR,F.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)F.iridescenceMap.value=R.iridescenceMap,W(R.iridescenceMap,F.iridescenceMapTransform);if(R.iridescenceThicknessMap)F.iridescenceThicknessMap.value=R.iridescenceThicknessMap,W(R.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(R.transmission>0){if(F.transmission.value=R.transmission,F.transmissionSamplerMap.value=z.texture,F.transmissionSamplerSize.value.set(z.width,z.height),R.transmissionMap)F.transmissionMap.value=R.transmissionMap,W(R.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=R.thickness,R.thicknessMap)F.thicknessMap.value=R.thicknessMap,W(R.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=R.attenuationDistance,F.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(F.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)F.anisotropyMap.value=R.anisotropyMap,W(R.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=R.specularIntensity,F.specularColor.value.copy(R.specularColor),R.specularColorMap)F.specularColorMap.value=R.specularColorMap,W(R.specularColorMap,F.specularColorMapTransform);if(R.specularIntensityMap)F.specularIntensityMap.value=R.specularIntensityMap,W(R.specularIntensityMap,F.specularIntensityMapTransform)}function O(F,R){if(R.matcap)F.matcap.value=R.matcap}function V(F,R){let z=Q.get(R).light;F.referencePosition.value.setFromMatrixPosition(z.matrixWorld),F.nearDistance.value=z.shadow.camera.near,F.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:Z}}function Eq(J,Q,W,$){let Z={},K={};function H(z,w){let D=w.program;$.uniformBlockBinding(z,D,Z[z.id])}function Y(z,w){let D=Z[z.id];if(D===void 0)O(z),D=X(z),Z[z.id]=D,z.addEventListener("dispose",F);let C=w.program;$.updateUBOMapping(z,C);let P=Q.render.frame;if(K[z.id]!==P)U(z),K[z.id]=P}function X(z){let w=J.createBuffer(),D=z.__size,C=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,w),J.bufferData(J.UNIFORM_BUFFER,D,C),J.bindBuffer(J.UNIFORM_BUFFER,null),w}function U(z){let w=Z[z.id],D=z.uniforms,C=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,w);for(let P=0,M=D.length;P<M;P++){let B=D[P];if(Array.isArray(B))for(let j=0,p=B.length;j<p;j++)G(B[j],P,j,C);else G(B,P,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(z,w,D,C){if(q(z,w,D,C)===!0){let{__offset:P,value:M}=z;if(Array.isArray(M)){let B=0;for(let j=0;j<M.length;j++){let p=M[j],S=V(p,!0);E(p,z.__data,B),B+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else E(M,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,z.__data)}}function E(z,w,D){if(typeof z==="number"||typeof z==="boolean")w[D]=z;else if(z.isMatrix3)w[D]=z.elements[0],w[D+1]=z.elements[1],w[D+2]=z.elements[2],w[D+3]=0,w[D+4]=z.elements[3],w[D+5]=z.elements[4],w[D+6]=z.elements[5],w[D+7]=0,w[D+8]=z.elements[6],w[D+9]=z.elements[7],w[D+10]=z.elements[8],w[D+11]=0;else if(ArrayBuffer.isView(z))w.set(z.subarray(0,w.length-D),D);else z.toArray(w,D)}function q(z,w,D,C){let P=z.value,M=w+"_"+D;if(Array.isArray(P)){if(C[M]===void 0)C[M]=[];let B=C[M],j=!1;for(let p=0;p<P.length;p++)if(N(P[p],B,p)===!0)j=!0;return j}return N(P,C,M)}function N(z,w,D){if(w[D]===void 0){if(typeof z==="number"||typeof z==="boolean")w[D]=z;else if(ArrayBuffer.isView(z))w[D]=z.slice();else w[D]=z.clone();return!0}else{let C=w[D];if(typeof z==="number"||typeof z==="boolean"){if(C!==z)return w[D]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(C.equals(z)===!1)return C.copy(z),!0}return!1}function O(z){let w=z.uniforms,D=0,C=16;for(let M=0,B=w.length;M<B;M++){let j=Array.isArray(w[M])?w[M]:[w[M]];for(let p=0,S=j.length;p<S;p++){let g=j[p],o=Array.isArray(g.value)?g.value:[g.value],I=Array.isArray(w[M])||Array.isArray(g.value),c=D;for(let x=0,K0=o.length;x<K0;x++){let u=o[x],t=V(u,I),W0=D%C,D0=W0%t.boundary,i=W0+D0;if(D+=D0,i!==0&&C-i<t.storage)D+=C-i;if(x===0)c=D;D+=t.storage}let a=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new a((D-c)/Float32Array.BYTES_PER_ELEMENT),g.__offset=c}}let P=D%C;if(P>0)D+=C-P;return z.__size=D,z.__cache={},this}function V(z,w){let D={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")D.boundary=4,D.storage=4;else if(z.isVector2)D.boundary=8,D.storage=8;else if(z.isVector3||z.isColor)D.boundary=16,D.storage=12;else if(z.isVector4)D.boundary=16,D.storage=16;else if(z.isMatrix3)D.boundary=16,D.storage=48;else if(z.isMatrix4)D.boundary=16,D.storage=64;else if(z.isTexture)w0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))D.boundary=16,D.storage=z.byteLength;else w0("WebGLRenderer: Unsupported uniform value type.",z);if(w===!0)D.boundary=16,D.storage=Math.ceil(D.storage/16)*16;return D}function F(z){let w=z.target;w.removeEventListener("dispose",F),J.deleteBuffer(Z[w.id]),delete Z[w.id],delete K[w.id]}function R(){for(let z in Z)J.deleteBuffer(Z[z]);Z={},K={}}return{bind:H,update:Y,dispose:R}}var qq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S6=null;function Nq(){if(S6===null)S6=new q1(qq,16,16,g7,P6),S6.name="DFG_LUT",S6.minFilter=b8,S6.magFilter=b8,S6.wrapS=D9,S6.wrapT=D9,S6.generateMipmaps=!1,S6.needsUpdate=!0;return S6}class K${constructor(J={}){let{canvas:Q=_5(),context:W=null,depth:$=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:q=B6}=J;this.isWebGLRenderer=!0;let N;if(W!==null){if(typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=W.getContextAttributes().alpha}else N=K;let O=q,V=new Set([sQ,nQ,cQ]),F=new Set([B6,U7,H1,x7,dQ,uQ]),R=new Uint32Array(4),z=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},D=null,C=null,P=[],M=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=C6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,p=!1,S=null,g=null,o=null,I=null;this._outputColorSpace=$6;let c=0,a=0,x=null,K0=-1,u=null,t=new J8,W0=new J8,D0=null,i=new P0(0),Q0=0,k0=Q.width,I0=Q.height,A0=1,V0=null,a0=null,m0=new J8(0,0,k0,I0),b0=new J8(0,0,k0,I0),Y8=!1,n0=new y7,q8=new TJ,N8=!1,c8=!1,e8=new v0,F8=new v,T8=new J8,n8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s8=!1;function F6(){return x===null?A0:1}let y=W;function O6(k,T){return Q.getContext(k,T)}let r0,D8,E0,K8,T0,h0,S8,_,L,h,e,r,Z0,X0,m,s,H0,A,n,d,J0,$0,G0;try{let k={alpha:!0,depth:$,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${jZ}`);if(Q.addEventListener("webglcontextlost",N0,!1),Q.addEventListener("webglcontextrestored",C0,!1),Q.addEventListener("webglcontextcreationerror",x0,!1),y===null){if(y=O6("webgl2",k),y===null)if(O6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_0()}catch(k){throw Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",C0,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),j0("WebGLRenderer: "+k.message),k}function _0(){if(r0=new wG(y),r0.init(),J0=new Hq(y,r0),D8=new NG(y,r0,J,J0),E0=new Zq(y,r0),D8.reversedDepthBuffer&&E)E0.buffers.depth.setReversed(!0);g=y.createFramebuffer(),o=y.createFramebuffer(),I=y.createFramebuffer(),K8=new PG(y),T0=new uE,h0=new Kq(y,r0,E0,T0,D8,J0,K8),S8=new zG(j),_=new AY(y),$0=new EG(y,_),L=new _G(y,_,K8,$0),h=new AG(y,L,_,$0,K8),A=new IG(y,D8,h0),m=new FG(T0),e=new dE(j,S8,r0,D8,$0,m),r=new Gq(j,T0),Z0=new nE,X0=new tE(r0),H0=new GG(j,S8,E0,h,N,Y),s=new $q(j,h,D8),G0=new Eq(y,K8,D8,E0),n=new qG(y,r0,K8),d=new CG(y,r0,K8),K8.programs=e.programs,j.capabilities=D8,j.extensions=r0,j.properties=T0,j.renderLists=Z0,j.shadowMap=s,j.state=E0,j.info=K8}if(O!==B6)B=new SG(O,Q.width,Q.height,H,$,Z);let z0=new zK(j,y);this.xr=z0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=r0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=r0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return A0},this.setPixelRatio=function(k){if(k===void 0)return;A0=k,this.setSize(k0,I0,!1)},this.getSize=function(k){return k.set(k0,I0)},this.setSize=function(k,T,l=!0){if(z0.isPresenting){w0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(k0=k,I0=T,Q.width=Math.floor(k*A0),Q.height=Math.floor(T*A0),l===!0)Q.style.width=k+"px",Q.style.height=T+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,k,T)},this.getDrawingBufferSize=function(k){return k.set(k0*A0,I0*A0).floor()},this.setDrawingBufferSize=function(k,T,l){k0=k,I0=T,A0=l,Q.width=Math.floor(k*l),Q.height=Math.floor(T*l),this.setViewport(0,0,k,T)},this.setEffects=function(k){if(O===B6){j0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let T=0;T<k.length;T++)if(k[T].isOutputPass===!0){w0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(t)},this.getViewport=function(k){return k.copy(m0)},this.setViewport=function(k,T,l,f){if(k.isVector4)m0.set(k.x,k.y,k.z,k.w);else m0.set(k,T,l,f);E0.viewport(t.copy(m0).multiplyScalar(F6()).round())},this.getScissor=function(k){return k.copy(b0)},this.setScissor=function(k,T,l,f){if(k.isVector4)b0.set(k.x,k.y,k.z,k.w);else b0.set(k,T,l,f);E0.scissor(W0.copy(b0).multiplyScalar(F6()).round())},this.getScissorTest=function(){return Y8},this.setScissorTest=function(k){E0.setScissorTest(Y8=k)},this.setOpaqueSort=function(k){V0=k},this.setTransparentSort=function(k){a0=k},this.getClearColor=function(k){return k.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(k=!0,T=!0,l=!0){let f=0;if(k){let b=!1;if(x!==null){let U0=x.texture.format;b=V.has(U0)}if(b){let U0=x.texture.type,R0=F.has(U0),Y0=H0.getClearColor(),O0=H0.getClearAlpha(),B0=Y0.r,f0=Y0.g,u0=Y0.b;if(R0)R[0]=B0,R[1]=f0,R[2]=u0,R[3]=O0,y.clearBufferuiv(y.COLOR,0,R);else z[0]=B0,z[1]=f0,z[2]=u0,z[3]=O0,y.clearBufferiv(y.COLOR,0,z)}else f|=y.COLOR_BUFFER_BIT}if(T)f|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)f|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(f!==0)y.clear(f)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),S=k},this.dispose=function(){Q.removeEventListener("webglcontextlost",N0,!1),Q.removeEventListener("webglcontextrestored",C0,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),H0.dispose(),Z0.dispose(),X0.dispose(),h0.dispose(),T0.dispose(),S8.dispose(),h.dispose(),L.dispose(),$0.dispose(),G0.dispose(),e.dispose(),z0.dispose(),z0.removeEventListener("sessionstart",y$),z0.removeEventListener("sessionend",h$),_7.stop()};function N0(k){k.preventDefault(),W1("WebGLRenderer: Context Lost."),p=!0}function C0(){W1("WebGLRenderer: Context Restored."),p=!1;let k=K8.autoReset,T=s.enabled,l=s.autoUpdate,f=s.needsUpdate,b=s.type;_0(),K8.autoReset=k,s.enabled=T,s.autoUpdate=l,s.needsUpdate=f,s.type=b}function x0(k){j0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function F0(k){let T=k.target;T.removeEventListener("dispose",F0),t0(T)}function t0(k){B8(k),T0.remove(k)}function B8(k){let T=T0.get(k).programs;if(T!==void 0){if(T.forEach(function(l){e.releaseProgram(l)}),k.isShaderMaterial)e.releaseShaderCache(k)}}this.renderBufferDirect=function(k,T,l,f,b,U0){if(T===null)T=n8;let R0=b.isMesh&&b.matrixWorld.determinantAffine()<0,Y0=zH(k,T,l,f,b);E0.setMaterial(f,R0);let O0=l.index,B0=1;if(f.wireframe===!0){if(O0=L.getWireframeAttribute(l),O0===void 0)return;B0=2}let f0=l.drawRange,u0=l.attributes.position,M0=f0.start*B0,c0=(f0.start+f0.count)*B0;if(U0!==null)M0=Math.max(M0,U0.start*B0),c0=Math.min(c0,(U0.start+U0.count)*B0);if(O0!==null)M0=Math.max(M0,0),c0=Math.min(c0,O0.count);else if(u0!==void 0&&u0!==null)M0=Math.max(M0,0),c0=Math.min(c0,u0.count);let O8=c0-M0;if(O8<0||O8===1/0)return;$0.setup(b,f,Y0,l,O0);let H8,Q8=n;if(O0!==null)H8=_.get(O0),Q8=d,Q8.setIndex(H8);if(b.isMesh)if(f.wireframe===!0)E0.setLineWidth(f.wireframeLinewidth*F6()),Q8.setMode(y.LINES);else Q8.setMode(y.TRIANGLES);else if(b.isLine){let j8=f.linewidth;if(j8===void 0)j8=1;if(E0.setLineWidth(j8*F6()),b.isLineSegments)Q8.setMode(y.LINES);else if(b.isLineLoop)Q8.setMode(y.LINE_LOOP);else Q8.setMode(y.LINE_STRIP)}else if(b.isPoints)Q8.setMode(y.POINTS);else if(b.isSprite)Q8.setMode(y.TRIANGLES);if(b.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:j8,_multiDrawCounts:L0,_multiDrawCount:p8}=b,o0=O0?_.get(O0).bytesPerElement:1,C7=T0.get(f).currentProgram.getUniforms();for(let v8=0;v8<p8;v8++)C7.setValue(y,"_gl_DrawID",v8),Q8.render(j8[v8]/o0,L0[v8])}else Q8.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)Q8.renderInstances(M0,O8,b.count);else if(l.isInstancedBufferGeometry){let j8=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,L0=Math.min(l.instanceCount,j8);Q8.renderInstances(M0,O8,L0)}else Q8.render(M0,O8)};function x6(k,T,l,f){if(S!==null&&k.isNodeMaterial)S.setObject(f,k);if(N8===!0)m.setState(k,l,!1);if(k.transparent===!0&&k.side===i8&&k.forceSinglePass===!1)k.side=f8,k.needsUpdate=!0,l9(k,T,f),k.side=X7,k.needsUpdate=!0,l9(k,T,f),k.side=i8;else l9(k,T,f)}this.compile=function(k,T,l=null){if(l===null)l=k;if(S!==null)S.renderStart(k,T,l);if(C=X0.get(l),C.init(T),M.push(C),l.traverseVisible(function(b){if(b.isLight&&b.layers.test(T.layers)){if(C.pushLight(b),b.castShadow)C.pushShadow(b)}}),k!==l)k.traverseVisible(function(b){if(b.isLight&&b.layers.test(T.layers)){if(C.pushLight(b),b.castShadow)C.pushShadow(b)}});if(C.setupLights(),S!==null)S.updateLights(C.state.lightsArray);if(c8=this.localClippingEnabled,N8=m.init(this.clippingPlanes,c8),N8===!0)m.setGlobalState(this.clippingPlanes,T);if(S!==null)s.render(C.state.shadowsArray,l,T);let f=new Set;if(k.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let U0=b.material;if(U0)if(Array.isArray(U0))for(let R0=0;R0<U0.length;R0++){let Y0=U0[R0];x6(Y0,l,T,b),f.add(Y0)}else x6(U0,l,T,b),f.add(U0)}),C=M.pop(),S!==null)S.renderEnd();return f},this.compileAsync=function(k,T,l=null){let f=this.compile(k,T,l);return new Promise((b)=>{function U0(){if(f.forEach(function(R0){let O0=T0.get(R0).currentProgram;if(O0===void 0||O0.isReady())f.delete(R0)}),f.size===0){b(k);return}setTimeout(U0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)U0();else setTimeout(U0,10)})};let $Q=null;function DH(k){if($Q)$Q(k)}function y$(){_7.stop()}function h$(){_7.start()}let _7=new YK;if(_7.setAnimationLoop(DH),typeof self<"u")_7.setContext(self);this.setAnimationLoop=function(k){$Q=k,z0.setAnimationLoop(k),k===null?_7.stop():_7.start()},z0.addEventListener("sessionstart",y$),z0.addEventListener("sessionend",h$),this.render=function(k,T){if(T!==void 0&&T.isCamera!==!0){j0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;if(S!==null)S.renderStart(k,T);let l=z0.enabled===!0&&z0.isPresenting===!0,f=B!==null&&(x===null||l)&&B.begin(j,x);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(z0.enabled===!0&&z0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(z0.cameraAutoUpdate===!0)z0.updateCamera(T);T=z0.getCamera()}if(k.isScene===!0)k.onBeforeRender(j,k,T,x);if(C=X0.get(k,M.length),C.init(T),C.state.textureUnits=h0.getTextureUnits(),M.push(C),e8.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)q8.setFromArrayCamera(T);else n0.setFromProjectionMatrix(e8,jW,T.reversedDepth);if(c8=this.localClippingEnabled,N8=m.init(this.clippingPlanes,c8),D=Z0.get(k,P.length),D.init(),P.push(D),this.info.render.frame++,z0.enabled===!0&&z0.isPresenting===!0){let R0=j.xr.getDepthSensingMesh();if(R0!==null)ZQ(R0,T,-1/0,j.sortObjects)}if(ZQ(k,T,0,j.sortObjects),D.finish(),S!==null)S.updateLights(C.state.lightsArray);if(j.sortObjects===!0)D.sort(V0,a0);if(s8=z0.enabled===!1||z0.isPresenting===!1||z0.hasDepthSensing()===!1,s8)H0.addToRenderList(D,k);if(this.info.autoReset===!0)this.info.reset();if(N8===!0)m.beginShadows();let b=C.state.shadowsArray;if(s.render(b,k,T),N8===!0)m.endShadows();if((f&&B.hasRenderPass())===!1){let{opaque:R0,transmissive:Y0}=D;if(C.setupLights(),T.isArrayCamera){let O0=T.cameras;if(Y0.length>0)for(let B0=0,f0=O0.length;B0<f0;B0++){let u0=O0[B0];b$(R0,Y0,k,u0)}if(s8)H0.render(k);for(let B0=0,f0=O0.length;B0<f0;B0++){let u0=O0[B0];f$(D,k,u0,u0.viewport)}}else{if(Y0.length>0)b$(R0,Y0,k,T);if(s8)H0.render(k);f$(D,k,T)}}if(x!==null&&a===0)h0.updateMultisampleRenderTarget(x),h0.updateRenderTargetMipmap(x);if(f)B.end(j);if(k.isScene===!0)k.onAfterRender(j,k,T);if($0.resetDefaultState(),K0=-1,u=null,M.pop(),M.length>0){if(C=M[M.length-1],h0.setTextureUnits(C.state.textureUnits),N8===!0)m.setGlobalState(j.clippingPlanes,C.state.camera)}else C=null;if(P.pop(),P.length>0)D=P[P.length-1];else D=null;if(S!==null)S.renderEnd()};function ZQ(k,T,l,f){if(k.visible===!1)return;if(k.layers.test(T.layers)){if(k.isGroup)l=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(T)}else if(k.isLight){if(C.pushLight(k),k.castShadow)C.pushShadow(k)}else if(k.isSprite){let R0=T.isArrayCamera?q8:n0;if(!k.frustumCulled||k.intersectsFrustum(R0)){if(f)T8.setFromMatrixPosition(k.matrixWorld).applyMatrix4(e8);let Y0=h.update(k),O0=k.material;if(O0.visible)D.push(k,Y0,O0,l,T8.z,null,T)}}else if(k.isMesh||k.isLine||k.isPoints){let R0=T.isArrayCamera?q8:n0;if(!k.frustumCulled||k.intersectsFrustum(R0)){let Y0=h.update(k),O0=k.material;if(f){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();T8.copy(k.boundingSphere.center)}else{if(Y0.boundingSphere===null)Y0.computeBoundingSphere();T8.copy(Y0.boundingSphere.center)}T8.applyMatrix4(k.matrixWorld).applyMatrix4(e8)}if(Array.isArray(O0)){let B0=Y0.groups;for(let f0=0,u0=B0.length;f0<u0;f0++){let M0=B0[f0],c0=O0[M0.materialIndex];if(c0&&c0.visible)D.push(k,Y0,c0,l,T8.z,M0,T)}}else if(O0.visible)D.push(k,Y0,O0,l,T8.z,null,T)}}}let U0=k.children;for(let R0=0,Y0=U0.length;R0<Y0;R0++)ZQ(U0[R0],T,l,f)}function f$(k,T,l,f){let{opaque:b,transmissive:U0,transparent:R0}=k;if(C.setupLightsView(l),N8===!0)m.setGlobalState(j.clippingPlanes,l);if(f)E0.viewport(t.copy(f));if(b.length>0)v1(b,T,l);if(U0.length>0)v1(U0,T,l);if(R0.length>0)v1(R0,T,l);E0.buffers.depth.setTest(!0),E0.buffers.depth.setMask(!0),E0.buffers.color.setMask(!0),E0.setPolygonOffset(!1)}function b$(k,T,l,f){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[f.id]===void 0){let M0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[f.id]=new U6(1,1,{generateMipmaps:!0,type:M0?P6:B6,minFilter:D6,samples:Math.max(4,D8.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:p0.workingColorSpace})}let U0=C.state.transmissionRenderTarget[f.id],R0=f.viewport||t;U0.setSize(R0.z*j.transmissionResolutionScale,R0.w*j.transmissionResolutionScale);let Y0=j.getRenderTarget(),O0=j.getActiveCubeFace(),B0=j.getActiveMipmapLevel();if(j.setRenderTarget(U0),j.getClearColor(i),Q0=j.getClearAlpha(),Q0<1)j.setClearColor(16777215,0.5);if(j.clear(),s8)H0.render(l);let f0=j.toneMapping;j.toneMapping=C6;let u0=f.viewport;if(f.viewport!==void 0)f.viewport=void 0;if(C.setupLightsView(f),N8===!0)m.setGlobalState(j.clippingPlanes,f);if(v1(k,l,f),h0.updateMultisampleRenderTarget(U0),h0.updateRenderTargetMipmap(U0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let M0=!1;for(let c0=0,O8=T.length;c0<O8;c0++){let H8=T[c0],{object:Q8,geometry:j8,material:L0,group:p8}=H8;if(L0.side===i8&&Q8.layers.test(f.layers)){let o0=L0.side;L0.side=f8,L0.needsUpdate=!0,x$(Q8,l,f,j8,L0,p8),L0.side=o0,L0.needsUpdate=!0,M0=!0}}if(M0===!0)h0.updateMultisampleRenderTarget(U0),h0.updateRenderTargetMipmap(U0)}if(j.setRenderTarget(Y0,O0,B0),j.setClearColor(i,Q0),u0!==void 0)f.viewport=u0;j.toneMapping=f0}function v1(k,T,l){let f=T.isScene===!0?T.overrideMaterial:null;for(let b=0,U0=k.length;b<U0;b++){let R0=k[b],{object:Y0,geometry:O0,group:B0}=R0,f0=R0.material;if(f0.allowOverride===!0&&f!==null)f0=f;if(Y0.layers.test(l.layers))x$(Y0,T,l,O0,f0,B0)}}function x$(k,T,l,f,b,U0){if(S!==null&&b.isNodeMaterial)S.setObject(k,b);if(k.onBeforeRender(j,T,l,f,b,U0),k.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),b.onBeforeRender(j,T,l,f,k,U0),b.transparent===!0&&b.side===i8&&b.forceSinglePass===!1)b.side=f8,b.needsUpdate=!0,j.renderBufferDirect(l,T,f,b,k,U0),b.side=X7,b.needsUpdate=!0,j.renderBufferDirect(l,T,f,b,k,U0),b.side=i8;else j.renderBufferDirect(l,T,f,b,k,U0);k.onAfterRender(j,T,l,f,b,U0)}function g$(k){let T=0;for(let l of k)if(l.texture!==null)T++;return T}function l9(k,T,l){if(T.isScene!==!0)T=n8;let f=T0.get(k),b=C.state.lights,U0=C.state.shadowsArray,R0=b.state.version,Y0=e.getParameters(k,b.state,U0,T,l,C.state.lightProbeGridArray),O0=e.getProgramCacheKey(Y0),B0=f.programs;f.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?T.environment:null,f.fog=T.fog;let f0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(f.envMap=S8.get(k.envMap||f.environment,f0),f.envMapRotation=f.environment!==null&&k.envMap===null?T.environmentRotation:k.envMapRotation,B0===void 0)k.addEventListener("dispose",F0),B0=new Map,f.programs=B0,f.programVariants=new Map;let u0=B0.get(O0);if(u0!==void 0){if(f.currentProgram===u0&&f.lightsStateVersion===R0)return l$(k,Y0),u0}else{if(Y0.uniforms=e.getUniforms(k),S!==null&&k.isNodeMaterial)S.build(k,l,Y0);k.onBeforeCompile(Y0,j),u0=e.acquireProgram(Y0,O0),B0.set(O0,u0),f.uniforms=Y0.uniforms}let M0=f.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)M0.clippingPlanes=m.uniform;if(l$(k,Y0),f.needsLights=_H(k),f.lightsStateVersion=R0,f.needsLights)M0.ambientLightColor.value=b.state.ambient,M0.lightProbe.value=b.state.probe,M0.sunLights.value=b.state.sun,M0.sunLightShadows.value=b.state.sunShadow,M0.directionalLights.value=b.state.directional,M0.directionalLightShadows.value=b.state.directionalShadow,M0.spotLights.value=b.state.spot,M0.spotLightShadows.value=b.state.spotShadow,M0.rectAreaLights.value=b.state.rectArea,M0.ltc_1.value=b.state.rectAreaLTC1,M0.ltc_2.value=b.state.rectAreaLTC2,M0.pointLights.value=b.state.point,M0.pointLightShadows.value=b.state.pointShadow,M0.hemisphereLights.value=b.state.hemi,M0.sunShadowMatrix.value=b.state.sunShadowMatrix,M0.sunShadowCascade.value=b.state.sunShadowCascade,M0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,M0.spotLightMatrix.value=b.state.spotLightMatrix,M0.spotLightMap.value=b.state.spotLightMap,M0.pointShadowMatrix.value=b.state.pointShadowMatrix;return f.numLightProbeGrids=g$(C.state.lightProbeGridArray),f.currentProgram=u0,f.uniformsList=null,u0}function BH(k,T,l,f,b){let U0=T0.get(k),R0=U0.currentProgram.id+","+f+","+b,Y0=U0.programVariants.get(R0);if(Y0===void 0)Y0=l9(k,T,l),U0.programVariants.set(R0,Y0);else U0.currentProgram=Y0,U0.uniformsList=null,U0.outputColorSpace=f,U0.toneMapping=b;return Y0}function p$(k){if(k.uniformsList===null){let T=k.currentProgram.getUniforms();k.uniformsList=w1.seqWithValue(T.seq,k.uniforms)}return k.uniformsList}function l$(k,T){let l=T0.get(k);l.outputColorSpace=T.outputColorSpace,l.batching=T.batching,l.batchingColor=T.batchingColor,l.instancing=T.instancing,l.instancingColor=T.instancingColor,l.instancingMorph=T.instancingMorph,l.skinning=T.skinning,l.morphTargets=T.morphTargets,l.morphNormals=T.morphNormals,l.morphColors=T.morphColors,l.morphTargetsCount=T.morphTargetsCount,l.numClippingPlanes=T.numClippingPlanes,l.numIntersection=T.numClipIntersection,l.vertexAlphas=T.vertexAlphas,l.vertexTangents=T.vertexTangents,l.toneMapping=T.toneMapping}function zH(k,T,l,f,b){if(T.isScene!==!0)T=n8;h0.resetTextureUnits();let U0=T.fog,R0=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,Y0=x===null?j.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:p0.workingColorSpace,O0=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B0=S8.get(f.envMap||R0,O0),f0=f.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,u0=!!l.attributes.tangent&&(!!f.normalMap||f.anisotropy>0),M0=!!l.morphAttributes.position,c0=!!l.morphAttributes.normal,O8=!!l.morphAttributes.color,H8=C6;if(f.toneMapped){if(x===null||x.isXRRenderTarget===!0)H8=j.toneMapping}let Q8=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,j8=Q8!==void 0?Q8.length:0,L0=T0.get(f),p8=C.state.lights;if(N8===!0){if(c8===!0||k!==u){let U8=k===u&&f.id===K0;m.setState(f,k,U8)}}let o0=!1,C7=!1;if(f.version===L0.__version){if(L0.needsLights&&L0.lightsStateVersion!==p8.state.version)o0=!0;else if(b.isBatchedMesh&&L0.batching===!1)o0=!0;else if(!b.isBatchedMesh&&L0.batching===!0)o0=!0;else if(b.isBatchedMesh&&L0.batchingColor===!0&&b._colorsTexture===null)o0=!0;else if(b.isBatchedMesh&&L0.batchingColor===!1&&b._colorsTexture!==null)o0=!0;else if(b.isInstancedMesh&&L0.instancing===!1)o0=!0;else if(!b.isInstancedMesh&&L0.instancing===!0)o0=!0;else if(b.isSkinnedMesh&&L0.skinning===!1)o0=!0;else if(!b.isSkinnedMesh&&L0.skinning===!0)o0=!0;else if(b.isInstancedMesh&&L0.instancingColor===!0&&b.instanceColor===null)o0=!0;else if(b.isInstancedMesh&&L0.instancingColor===!1&&b.instanceColor!==null)o0=!0;else if(b.isInstancedMesh&&L0.instancingMorph===!0&&b.morphTexture===null)o0=!0;else if(b.isInstancedMesh&&L0.instancingMorph===!1&&b.morphTexture!==null)o0=!0;else if(L0.envMap!==B0)o0=!0;else if(f.fog===!0&&L0.fog!==U0)o0=!0;else if(L0.numClippingPlanes!==void 0&&(L0.numClippingPlanes!==m.numPlanes||L0.numIntersection!==m.numIntersection))o0=!0;else if(L0.vertexAlphas!==f0)o0=!0;else if(L0.vertexTangents!==u0)o0=!0;else if(L0.morphTargets!==M0)o0=!0;else if(L0.morphNormals!==c0)o0=!0;else if(L0.morphColors!==O8)o0=!0;else if(L0.morphTargetsCount!==j8)o0=!0;else if(L0.numLightProbeGrids!==g$(C.state.lightProbeGridArray))o0=!0;else if(L0.outputColorSpace!==Y0||L0.toneMapping!==H8)C7=!0}else o0=!0,L0.__version=f.version;let v8=L0.currentProgram;if(o0===!0||C7===!0){if(v8=C7===!0?BH(f,T,b,Y0,H8):l9(f,T,b),S&&f.isNodeMaterial)S.onUpdateProgram(f,v8,L0)}let y1=!1,e6=!1,P7=!1,s0=v8.getUniforms(),I8=L0.uniforms;if(E0.useProgram(v8.program))y1=!0,e6=!0,P7=!0;if(f.id!==K0)K0=f.id,e6=!0;if(y1||u!==k){if(E0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();s0.setValue(y,"projectionMatrix",k.projectionMatrix),s0.setValue(y,"viewMatrix",k.matrixWorldInverse);let z8=s0.map.cameraPosition;if(z8!==void 0)z8.setValue(y,F8.setFromMatrixPosition(k.matrixWorld));if(D8.logarithmicDepthBuffer)s0.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(f.isMeshPhongMaterial||f.isMeshToonMaterial||f.isMeshLambertMaterial||f.isMeshBasicMaterial||f.isMeshStandardMaterial||f.isShaderMaterial)s0.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(u!==k)u=k,e6=!0,P7=!0}if(L0.needsLights){if(p8.state.sunShadowMap.length>0)s0.setValue(y,"sunShadowMap",p8.state.sunShadowMap,h0);if(p8.state.directionalShadowMap.length>0)s0.setValue(y,"directionalShadowMap",p8.state.directionalShadowMap,h0);if(p8.state.spotShadowMap.length>0)s0.setValue(y,"spotShadowMap",p8.state.spotShadowMap,h0);if(p8.state.pointShadowMap.length>0)s0.setValue(y,"pointShadowMap",p8.state.pointShadowMap,h0)}if(b.isSkinnedMesh){s0.setOptional(y,b,"bindMatrix"),s0.setOptional(y,b,"bindMatrixInverse");let U8=b.skeleton;if(U8){if(U8.boneTexture===null)U8.computeBoneTexture();s0.setValue(y,"boneTexture",U8.boneTexture,h0)}}if(b.isBatchedMesh){if(s0.setOptional(y,b,"batchingTexture"),s0.setValue(y,"batchingTexture",b._matricesTexture,h0),s0.setOptional(y,b,"batchingIdTexture"),s0.setValue(y,"batchingIdTexture",b._indirectTexture,h0),s0.setOptional(y,b,"batchingColorTexture"),b._colorsTexture!==null)s0.setValue(y,"batchingColorTexture",b._colorsTexture,h0)}let R6=l.morphAttributes;if(R6.position!==void 0||R6.normal!==void 0||R6.color!==void 0)A.update(b,l,v8);if(e6||L0.receiveShadow!==b.receiveShadow)L0.receiveShadow=b.receiveShadow,s0.setValue(y,"receiveShadow",b.receiveShadow);if((f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial)&&f.envMap===null&&T.environment!==null)I8.envMapIntensity.value=T.environmentIntensity;if(I8.dfgLUT!==void 0)I8.dfgLUT.value=Nq();if(e6){if(s0.setValue(y,"toneMappingExposure",j.toneMappingExposure),L0.needsLights)wH(I8,P7);if(U0&&f.fog===!0)r.refreshFogUniforms(I8,U0);if(r.refreshMaterialUniforms(I8,f,A0,I0,C.state.transmissionRenderTarget[k.id]),L0.needsLights&&L0.numLightProbeGrids>0){let U8=w,z8=0;for(let g6 of C.state.lightProbeGridArray){if(g6.texture===null)continue;U8.textures[z8]=g6.texture,U8.min[z8]=g6.boundingBox.min,U8.max[z8]=g6.boundingBox.max,U8.resolution[z8]=g6.resolution,z8++}for(let g6 in U8)U8[g6].length=z8;I8.probesSH.value=U8.textures,I8.probesMin.value=U8.min,I8.probesMax.value=U8.max,I8.probesResolution.value=U8.resolution}w1.upload(y,p$(L0),I8,h0)}if(f.isShaderMaterial&&f.uniformsNeedUpdate===!0)w1.upload(y,p$(L0),I8,h0),f.uniformsNeedUpdate=!1;if(f.isSpriteMaterial)s0.setValue(y,"center",b.center);if(s0.setValue(y,"modelViewMatrix",b.modelViewMatrix),s0.setValue(y,"normalMatrix",b.normalMatrix),s0.setValue(y,"modelMatrix",b.matrixWorld),f.uniformsGroups!==void 0){let U8=f.uniformsGroups;for(let z8=0,g6=U8.length;z8<g6;z8++){let d$=U8[z8];G0.update(d$,v8),G0.bind(d$,v8)}}return v8}function wH(k,T){k.ambientLightColor.needsUpdate=T,k.lightProbe.needsUpdate=T,k.sunLights.needsUpdate=T,k.sunLightShadows.needsUpdate=T,k.directionalLights.needsUpdate=T,k.directionalLightShadows.needsUpdate=T,k.pointLights.needsUpdate=T,k.pointLightShadows.needsUpdate=T,k.spotLights.needsUpdate=T,k.spotLightShadows.needsUpdate=T,k.rectAreaLights.needsUpdate=T,k.hemisphereLights.needsUpdate=T}function _H(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(k,T,l){let f=T0.get(k);if(f.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,f.__autoAllocateDepthBuffer===!1)f.__useRenderToTexture=!1;T0.get(k.texture).__webglTexture=T,T0.get(k.depthTexture).__webglTexture=f.__autoAllocateDepthBuffer?void 0:l,f.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,T){let l=T0.get(k);l.__webglFramebuffer=T,l.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(k,T=0,l=0){x=k,c=T,a=l;let f=null,b=!1,U0=!1;if(k){let Y0=T0.get(k);if(Y0.__useDefaultFramebuffer!==void 0){E0.bindFramebuffer(y.FRAMEBUFFER,Y0.__webglFramebuffer),t.copy(k.viewport),W0.copy(k.scissor),D0=k.scissorTest,E0.viewport(t),E0.scissor(W0),E0.setScissorTest(D0),K0=-1;return}else if(Y0.__webglFramebuffer===void 0)h0.setupRenderTarget(k);else if(Y0.__hasExternalTextures)h0.rebindTextures(k,T0.get(k.texture).__webglTexture,T0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let f0=k.depthTexture;if(Y0.__boundDepthTexture!==f0){if(f0!==null&&T0.has(f0)&&(k.width!==f0.image.width||k.height!==f0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");h0.setupDepthRenderbuffer(k)}}let O0=k.texture;if(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)U0=!0;let B0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(B0[T]))f=B0[T][l];else f=B0[T];b=!0}else if(k.samples>0&&h0.useMultisampledRTT(k)===!1)f=T0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(B0))f=B0[l];else f=B0;t.copy(k.viewport),W0.copy(k.scissor),D0=k.scissorTest}else t.copy(m0).multiplyScalar(A0).floor(),W0.copy(b0).multiplyScalar(A0).floor(),D0=Y8;if(l!==0)f=g;if(E0.bindFramebuffer(y.FRAMEBUFFER,f))E0.drawBuffers(k,f);if(E0.viewport(t),E0.scissor(W0),E0.setScissorTest(D0),b){let Y0=T0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+T,Y0.__webglTexture,l)}else if(U0){let Y0=T;for(let O0=0;O0<k.textures.length;O0++){let B0=T0.get(k.textures[O0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+O0,B0.__webglTexture,l,Y0)}}else if(k!==null&&l!==0){let Y0=T0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Y0.__webglTexture,l)}K0=-1};function m$(k){let T=T0.get(k);if(T.__readFormat!==k.format||T.__readType!==k.type)T.__readFormat=k.format,T.__readType=k.type,T.__formatReadable=D8.textureFormatReadable(k.format),T.__typeReadable=D8.textureTypeReadable(k.type);return T}if(this.readRenderTargetPixels=function(k,T,l,f,b,U0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget)){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0){E0.bindFramebuffer(y.FRAMEBUFFER,O0);try{let B0=k.textures[Y0],f0=B0.format,u0=B0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+Y0);let M0=m$(B0);if(M0.__formatReadable===!1){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(M0.__typeReadable===!1){j0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=k.width-f&&(l>=0&&l<=k.height-b))y.readPixels(T,l,f,b,J0.convert(f0),J0.convert(u0),U0)}finally{let B0=x!==null?T0.get(x).__webglFramebuffer:null;E0.bindFramebuffer(y.FRAMEBUFFER,B0)}}},this.readRenderTargetPixelsAsync=async function(k,T,l,f,b,U0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0)if(T>=0&&T<=k.width-f&&(l>=0&&l<=k.height-b)){E0.bindFramebuffer(y.FRAMEBUFFER,O0);let B0=k.textures[Y0],f0=B0.format,u0=B0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+Y0);let M0=m$(B0);if(M0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(M0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let c0=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,c0),y.bufferData(y.PIXEL_PACK_BUFFER,U0.byteLength,y.STREAM_READ),y.readPixels(T,l,f,b,J0.convert(f0),J0.convert(u0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let O8=x!==null?T0.get(x).__webglFramebuffer:null;E0.bindFramebuffer(y.FRAMEBUFFER,O8);let H8=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await P5(y,H8,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,c0),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,U0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(c0),y.deleteSync(H8),U0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,T=null,l=0){let f=Math.pow(2,-l),b=Math.floor(k.image.width*f),U0=Math.floor(k.image.height*f),R0=T!==null?T.x:0,Y0=T!==null?T.y:0;h0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,R0,Y0,b,U0),E0.unbindTexture()},this.copyTextureToTexture=function(k,T,l=null,f=null,b=0,U0=0){let R0,Y0,O0,B0,f0,u0,M0,c0,O8,H8=k.isCompressedTexture?k.mipmaps[U0]:k.image;if(l!==null)R0=l.max.x-l.min.x,Y0=l.max.y-l.min.y,O0=l.isBox3?l.max.z-l.min.z:1,B0=l.min.x,f0=l.min.y,u0=l.isBox3?l.min.z:0;else{let s0=Math.pow(2,-b);if(R0=Math.floor(H8.width*s0),Y0=Math.floor(H8.height*s0),k.isDataArrayTexture)O0=H8.depth;else if(k.isData3DTexture)O0=Math.floor(H8.depth*s0);else O0=1;B0=0,f0=0,u0=0}if(f!==null)M0=f.x,c0=f.y,O8=f.z;else M0=0,c0=0,O8=0;let Q8=J0.convert(T.format),j8=J0.convert(T.type),L0;if(T.isData3DTexture)h0.setTexture3D(T,0),L0=y.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)h0.setTexture2DArray(T,0),L0=y.TEXTURE_2D_ARRAY;else h0.setTexture2D(T,0),L0=y.TEXTURE_2D;E0.activeTexture(y.TEXTURE0),E0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,T.flipY),E0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),E0.pixelStorei(y.UNPACK_ALIGNMENT,T.unpackAlignment);let p8=E0.getParameter(y.UNPACK_ROW_LENGTH),o0=E0.getParameter(y.UNPACK_IMAGE_HEIGHT),C7=E0.getParameter(y.UNPACK_SKIP_PIXELS),v8=E0.getParameter(y.UNPACK_SKIP_ROWS),y1=E0.getParameter(y.UNPACK_SKIP_IMAGES);E0.pixelStorei(y.UNPACK_ROW_LENGTH,H8.width),E0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,H8.height),E0.pixelStorei(y.UNPACK_SKIP_PIXELS,B0),E0.pixelStorei(y.UNPACK_SKIP_ROWS,f0),E0.pixelStorei(y.UNPACK_SKIP_IMAGES,u0);let e6=k.isDataArrayTexture||k.isData3DTexture,P7=T.isDataArrayTexture||T.isData3DTexture;if(k.isDepthTexture){let s0=T0.get(k),I8=T0.get(T),R6=T0.get(s0.__renderTarget),U8=T0.get(I8.__renderTarget);E0.bindFramebuffer(y.READ_FRAMEBUFFER,R6.__webglFramebuffer),E0.bindFramebuffer(y.DRAW_FRAMEBUFFER,U8.__webglFramebuffer);for(let z8=0;z8<O0;z8++){if(e6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,T0.get(k).__webglTexture,b,u0+z8),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,T0.get(T).__webglTexture,U0,O8+z8);y.blitFramebuffer(B0,f0,B0+R0,f0+Y0,M0,c0,M0+R0,c0+Y0,y.DEPTH_BUFFER_BIT,y.NEAREST)}E0.bindFramebuffer(y.READ_FRAMEBUFFER,null),E0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(b!==0||k.isRenderTargetTexture||T0.has(k)){let s0=T0.get(k),I8=T0.get(T);E0.bindFramebuffer(y.READ_FRAMEBUFFER,o),E0.bindFramebuffer(y.DRAW_FRAMEBUFFER,I);for(let R6=0;R6<O0;R6++){if(e6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,s0.__webglTexture,b,u0+R6);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,s0.__webglTexture,b);if(P7)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,I8.__webglTexture,U0,O8+R6);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,I8.__webglTexture,U0);if(b!==0)y.blitFramebuffer(B0,f0,B0+R0,f0+Y0,M0,c0,M0+R0,c0+Y0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(P7)y.copyTexSubImage3D(L0,U0,M0,c0,O8+R6,B0,f0,R0,Y0);else y.copyTexSubImage2D(L0,U0,M0,c0,B0,f0,R0,Y0)}E0.bindFramebuffer(y.READ_FRAMEBUFFER,null),E0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(P7)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(L0,U0,M0,c0,O8,R0,Y0,O0,Q8,j8,H8.data);else if(T.isCompressedArrayTexture)y.compressedTexSubImage3D(L0,U0,M0,c0,O8,R0,Y0,O0,Q8,H8.data);else y.texSubImage3D(L0,U0,M0,c0,O8,R0,Y0,O0,Q8,j8,H8);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,U0,M0,c0,R0,Y0,Q8,j8,H8.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,U0,M0,c0,H8.width,H8.height,Q8,H8.data);else y.texSubImage2D(y.TEXTURE_2D,U0,M0,c0,R0,Y0,Q8,j8,H8);if(E0.pixelStorei(y.UNPACK_ROW_LENGTH,p8),E0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,o0),E0.pixelStorei(y.UNPACK_SKIP_PIXELS,C7),E0.pixelStorei(y.UNPACK_SKIP_ROWS,v8),E0.pixelStorei(y.UNPACK_SKIP_IMAGES,y1),U0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)y.generateMipmap(L0);E0.unbindTexture()},this.initRenderTarget=function(k){if(T0.get(k).__webglFramebuffer===void 0)h0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)h0.setTextureCube(k,0);else if(k.isData3DTexture)h0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)h0.setTexture2DArray(k,0);else h0.setTexture2D(k,0);E0.unbindTexture()},this.resetState=function(){c=0,a=0,x=null,E0.reset(),$0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=p0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=p0._getUnpackColorSpace()}}var{sin:V7,cos:u7,PI:c7,abs:eO,hypot:JR,min:Fq,max:Oq,atan2:Rq}=Math,{clamp:D7,lerp:Mq}=T6,v6=(...J)=>new v(...J),QR=v6(0,1,0),WR=v6(0,0,1);function H$(J,Q,W){let $=D7((W-J)/(Q-J),0,1);return $*$*(3-2*$)}var Y$=(J,Q,W)=>J+Rq(V7(Q-J),u7(Q-J))*W,rJ=(J,Q,W,$=5)=>Mq(J,Q,1-Math.exp(-W*$)),_K=1.58,X$=3.1,U$=6.9;class G${constructor(){this.p=v6(0,_K,5.9),this.e={p:v6(-0.96,0,2.8),yaw:0.29,mode:"idle",stride:0},this.vel=v6(),this.yaw=0,this.pitch=-0.065,this.time=this.foot=this.rise=0,this.calledUntil=-1,this.events=[]}get near(){return Math.hypot(this.p.x-this.e.p.x,this.p.z-this.e.p.z)<3.65}act(){if(!this.near||this.time<this.calledUntil)return;this.calledUntil=this.time+1.6,this.events.push({nod:!0})}tick(J,Q={}){let{p:W,e:$,vel:Z}=this;this.time+=J,this.guiding=!!Q.guide,this.yaw+=Q.yaw||0,this.pitch=D7(this.pitch+(Q.pitch||0),-1.42,1.42);let K,H;if(Q.guide)K=-0.43-W.x,H=-3.68-W.z,this.yaw=Y$(this.yaw,Math.atan2(-K,Math.max(1,-H)),1-Math.exp(-5*J)),this.pitch=rJ(this.pitch,-0.055,J);else{let O=Q.x||0,V=Q.z||0,F=u7(this.yaw),R=V7(this.yaw);K=O*F-V*R,H=-O*R-V*F}let Y=(Q.fast?4.7:2.55)/Math.max(1,Math.hypot(K,H));Z.x=rJ(Z.x,K*Y,J,16),Z.z=rJ(Z.z,H*Y,J,16);let{x:X,z:U}=W;if(W.x=D7(X+J*Z.x,-X$,X$),W.z=D7(U+J*Z.z,-U$,U$),this.foot+=Math.hypot(W.x-X,W.z-U),this.foot>0.81)this.foot-=0.81,this.events.push({fx:"foot"});this.rise=H$(3.4,-3.49,W.z);let E=D7(W.z-2.85,-6.25,2.8)-$.p.z,q=this.time<this.calledUntil||Math.abs(E)<0.03;$.stride=q?0:Math.min(3.46,Math.abs(E)*7);let N=q?Math.atan2(W.x-$.p.x,W.z-$.p.z):E<0?Math.PI:0;$.yaw=Y$($.yaw,N,1-Math.exp(-J*10)),$.stride*=Math.max(0,u7(N-$.yaw)),$.p.z+=Math.sign(E)*$.stride*J,$.mode=$.stride>0.07?$.stride>2.66?"run":"walk":"idle"}}class E${enabled=!0;unlock(){if(!this.enabled||!window.AudioContext)return;if(this.ctx){this.ctx.resume().catch(()=>{});return}let J=this.ctx=new AudioContext,Q=J.sampleRate;this.master=J.createGain(),this.master.gain.value=0.64,this.master.connect(J.destination),this.noise=J.createBuffer(1,Q*6,Q);let W=this.noise.getChannelData(0);for(let $=0;$<W.length;$++)W[$]=Math.random()*2-1;this.air=this.emit(428,1.26,0.072,0,0,!0),this.low=this.emit(92,0.69,0.156,0,0,!0),this.surf=this.emit(780,1.43,0.074,0,0,!0),this.engine=this.emit(94,8,0.001,0,0,!0)}switch(){if(this.enabled=!this.enabled,this.enabled)this.unlock();if(this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.64:0,this.ctx.currentTime,0.052)}emit(J,Q,W,$,Z=0,K=!1){let H=this.ctx,Y=H.createBufferSource(),X=H.createBiquadFilter(),U=H.createGain(),G=H.currentTime+Z;if(Y.buffer=this.noise,Y.loop=K,X.type="bandpass",X.frequency.value=J,X.Q.value=Q,U.gain.value=W,Y.connect(X),X.connect(U),U.connect(this.master),Y.start(G,Math.random()*1.34),!K)U.gain.setValueAtTime(0.0001,G),U.gain.linearRampToValueAtTime(W,G+Math.min(0.185,$*0.14)),U.gain.exponentialRampToValueAtTime(0.0001,G+$),Y.stop(G+$+0.02);return X.volume=U.gain,X}tick(J){if(!this.ctx||!this.enabled)return;let Q=this.ctx.currentTime,W=J.room===2,$=J.flight?Math.min(1,J.flight.u.length()/13):J.room===2?0.23:0;this.engine.volume.setTargetAtTime(0.0001+0.114*$,Q,0.281),this.engine.frequency.setTargetAtTime(82+$*27+Math.sin(J.time*8.766)*2,Q,0.109),this.surf.volume.setTargetAtTime((0.057+0.026*Math.sin(J.time*1.281)+0.126*$)*(J.room===3?0.047:J.room===2?1:0.53),Q,0.173),this.surf.frequency.setTargetAtTime(657+223*Math.sin(J.time*1.131)+$*346,Q,0.128),this.air.frequency.setTargetAtTime(380+143*Math.sin(0.694*J.time)+(W?241:0)+$*387,this.ctx.currentTime,0.195),this.low.frequency.setTargetAtTime(81+(W?89:0)+$*36,this.ctx.currentTime,0.23)}fx(J){if(!this.enabled||!this.ctx)return;let Q=(...W)=>this.emit(...W);switch(J){case"horn":Q(97,10,2.13,3.8),Q(362,3,0.57,2.56,0.31),Q(867,0.8,0.431,4,0.28);break;case"flip":Q(148,0.88,0.81,1.81),Q(902,0.79,0.331,2.18,0.297);break;case"gravel":Q(1566,0.82,0.162,0.26),Q(276,1.71,0.295,0.18);break;case"stone":Q(254,1.119,0.469,0.191),Q(881,2.77,0.093,0.173);break;case"rope":Q(347,3.8,0.273,1.48),Q(2124,2.26,0.084,0.53,0.67),Q(184,1.6,0.443,0.62,1.54);break;case"land":Q(137,1.71,0.79,1.29),Q(875,0.88,0.153,2.41,0.2);break;case"leap":for(let W=0;W<9;W++){let $=W*0.558+Math.random()*0.294;Q(1541+Math.random()*618,0.94,0.13,0.426,$),Q(881+Math.random()*243,1.675,0.168,0.34,$+0.09)}break;case"splash":Q(310,0.83,0.57,2.92,0.17),Q(2267,1.08,0.61,2.17,0.69),Q(795,1.52,0.49,3.68,0.76);break;case"rise":Q(97,0.66,0.784,3.69),Q(388,1.29,0.341,3.7,1.371);break;case"wet":Q(739,1.8,0.34,0.47),Q(1859,1.46,0.17,0.48,0.048),Q(232,1.7,0.43,0.33);break;case"foot":Q(149+Math.random()*34,1.49,0.545,0.23),Q(1212,1.72,0.071,0.18);break;case"toss":Q(561,0.97,0.416,0.568);break;case"power":Q(93,1.3,1.473,0.98),Q(1706,3,0.31,0.168),Q(678,6,0.35,0.486,0.157);break;case"drop":Q(97,0.882,1.3,0.579),Q(529,2,0.334,0.423,0.04);break;case"take":Q(2113,1.56,0.241,0.248),Q(571,8,0.761,0.238,0.077);break;default:Q(1264,3.19,0.176,0.107),Q(397,2.84,0.46,0.112,0.021)}}}var Lq=()=>new v,q$=()=>new X8,y9=(J)=>J.getWorldPosition(Lq());function C1(J,Q,W,$=1){let Z=y9(J),K=y9(Q).sub(Z).normalize(),H=W.clone().sub(Z).normalize(),Y=q$().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(q$())).premultiply(J.parent.getWorldQuaternion(q$()).invert());J.quaternion.slerp(Y,$),J.updateWorldMatrix(!1,!0)}function N$(J,Q,W,$,Z,K=1){let H=y9(J),Y=y9(Q),X=y9(W),U=H.distanceTo(Y),G=Y.distanceTo(X),E=$.clone().sub(H),q=T6.clamp(E.length(),Math.abs(U-G)+0.0001,U+G-0.0001);E.normalize();let N=Z.clone().addScaledVector(E,-Z.dot(E)).normalize(),O=(U*U+q*q-G*G)/(2*q),V=Math.sqrt(Math.max(0,U*U-O*O)),F=H.clone().addScaledVector(E,O).addScaledVector(N,V);return C1(J,Q,F,K),C1(Q,W,$,K),y9(W).distanceTo($)}function PK(J,Q=!1){let W=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new M8;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let E=J[G],q=0,N=0;if(W!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in E.attributes){if(!$.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(K[O]===void 0)K[O]=[];K[O].push(E.attributes[O]),q++}if(q!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in E.morphAttributes){if(!Z.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[O].length!==J[0].morphAttributes[O].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+O+'" morph attribute.'),null;if(H[O]===void 0)H[O]=[];H[O].push(E.morphAttributes[O]),N++}if(N!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let O;if(W)O=E.index.count;else if(E.attributes.position!==void 0)O=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,O,G),U+=O}}if(W){let G=0,E=[];for(let q=0;q<J.length;++q){let N=J[q].index;for(let O=0;O<N.count;++O)E.push(N.getX(O)+G);G+=J[q].attributes.position.count}X.setIndex(E)}for(let G in K){let E=CK(K[G]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,E)}for(let G in H){let E=H[G][0].length;if(E===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let q=0;q<E;++q){let N=[];for(let V=0;V<H[G].length;++V)N.push(H[G][V][q]);let O=CK(N);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(O)}}return X}function CK(J){let Q,W,$,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(W===void 0)W=G.itemSize;if(W!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*W}let H=new Q(K),Y=new A8(H,W,$),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let E=X/W;for(let q=0,N=G.count;q<N;q++)for(let O=0;O<W;O++){let V=G.getComponent(q,O);Y.setComponent(q+E,O,V)}}else H.set(G.array,X);X+=G.count*W}if(Z!==void 0)Y.gpuType=Z;return Y}function F$(J,Q){if(Q===_W)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===w9||Q===Y1){let W=J.getIndex();if(W===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),W=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let $=W.count-2,Z=[];if(Q===w9)for(let K=1;K<=$;K++)Z.push(W.getX(0)),Z.push(W.getX(K)),Z.push(W.getX(K+1));else for(let K=0;K<$;K++)if(K%2===0)Z.push(W.getX(K)),Z.push(W.getX(K+1)),Z.push(W.getX(K+2));else Z.push(W.getX(K+2)),Z.push(W.getX(K+1)),Z.push(W.getX(K));if(Z.length/3!==$)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}function IK(J){let Q=new Map,W=new Map,$=J.clone();return AK(J,$,function(Z,K){Q.set(K,Z),W.set(Z,K)}),$.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return W.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),$}function AK(J,Q,W){W(J,Q);for(let $=0;$<J.children.length;$++)AK(J.children[$],Q.children[$],W)}class D$ extends r6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new bK(Q)}),this.register(function(Q){return new xK(Q)}),this.register(function(Q){return new gK(Q)}),this.register(function(Q){return new iK(Q)}),this.register(function(Q){return new oK(Q)}),this.register(function(Q){return new aK(Q)}),this.register(function(Q){return new lK(Q)}),this.register(function(Q){return new mK(Q)}),this.register(function(Q){return new dK(Q)}),this.register(function(Q){return new uK(Q)}),this.register(function(Q){return new fK(Q)}),this.register(function(Q){return new cK(Q)}),this.register(function(Q){return new pK(Q)}),this.register(function(Q){return new sK(Q)}),this.register(function(Q){return new nK(Q)}),this.register(function(Q){return new yK(Q)}),this.register(function(Q){return new L$(Q,l0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new L$(Q,l0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new rK(Q)})}load(J,Q,W,$){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=L7.extractUrlBase(J);K=L7.resolveURL(X,this.path)}else K=L7.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if($)$(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new k1(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},W,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,W,$){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===tK){try{K[l0.KHR_BINARY_GLTF]=new eK(J)}catch(G){if($)$(G);return}Z=JSON.parse(K[l0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if($)$(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new ZH(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],E=Z.extensionsRequired||[];switch(G){case l0.KHR_MATERIALS_UNLIT:K[G]=new hK;break;case l0.KHR_DRACO_MESH_COMPRESSION:K[G]=new JH(Z,this.dracoLoader);break;case l0.KHR_TEXTURE_TRANSFORM:K[G]=new QH;break;case l0.KHR_MESH_QUANTIZATION:K[G]=new WH;break;default:if(E.indexOf(G)>=0&&H[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse(W,$)}parseAsync(J,Q){let W=this;return new Promise(function($,Z){W.parse(J,Q,$,Z)})}}function kq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,W){J[Q]=W},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function E8(J,Q,W){let $=J.json.materials[Q];if($.extensions&&$.extensions[W])return $.extensions[W];return null}var l0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yK{constructor(J){this.parser=J,this.name=l0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,W="light:"+J,$=Q.cache.get(W);if($)return $;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new P0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],Z6);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new j9(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new T9(U),X.distance=G;break;case"spot":X=new mJ(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),y6(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),$=Promise.resolve(X),Q.cache.add(W,$),$}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,W=this.parser,Z=W.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return W._getNodeRef(Q.cache,H,Y)})}}class hK{constructor(){this.name=l0.KHR_MATERIALS_UNLIT}getMaterialType(){return G6}extendParams(J,Q,W){let $=[];J.color=new P0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],Z6),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)$.push(W.assignTexture(J,"map",Z.baseColorTexture,$6))}return Promise.all($)}}class fK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();if(W.emissiveStrength!==void 0)Q.emissiveIntensity=W.emissiveStrength;return Promise.resolve()}}class bK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.clearcoatFactor!==void 0)Q.clearcoat=W.clearcoatFactor;if(W.clearcoatTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatMap",W.clearcoatTexture));if(W.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=W.clearcoatRoughnessFactor;if(W.clearcoatRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",W.clearcoatRoughnessTexture));if(W.clearcoatNormalTexture!==void 0){if($.push(this.parser.assignTexture(Q,"clearcoatNormalMap",W.clearcoatNormalTexture)),W.clearcoatNormalTexture.scale!==void 0){let Z=W.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new S0(Z,Z)}}return Promise.all($)}}class xK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.diffuseRoughness=W.diffuseRoughnessFactor!==void 0?W.diffuseRoughnessFactor:0,W.diffuseRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",W.diffuseRoughnessTexture));return Promise.all($)}}class gK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();return Q.dispersion=W.dispersion!==void 0?W.dispersion:0,Promise.resolve()}}class pK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.iridescenceFactor!==void 0)Q.iridescence=W.iridescenceFactor;if(W.iridescenceTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceMap",W.iridescenceTexture));if(W.iridescenceIor!==void 0)Q.iridescenceIOR=W.iridescenceIor;if(W.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=W.iridescenceThicknessMinimum;if(W.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=W.iridescenceThicknessMaximum;if(W.iridescenceThicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",W.iridescenceThicknessTexture));return Promise.all($)}}class lK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_SHEEN}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.sheenColor=new P0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,W.sheenColorFactor!==void 0){let Z=W.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],Z6)}if(W.sheenRoughnessFactor!==void 0)Q.sheenRoughness=W.sheenRoughnessFactor;if(W.sheenColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenColorMap",W.sheenColorTexture,$6));if(W.sheenRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenRoughnessMap",W.sheenRoughnessTexture));return Promise.all($)}}class mK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.transmissionFactor!==void 0)Q.transmission=W.transmissionFactor;if(W.transmissionTexture!==void 0)$.push(this.parser.assignTexture(Q,"transmissionMap",W.transmissionTexture));return Promise.all($)}}class dK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_VOLUME}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.thickness=W.thicknessFactor!==void 0?W.thicknessFactor:0,W.thicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"thicknessMap",W.thicknessTexture));Q.attenuationDistance=W.attenuationDistance||1/0;let Z=W.attenuationColor||[1,1,1];return Q.attenuationColor=new P0().setRGB(Z[0],Z[1],Z[2],Z6),Promise.all($)}}class uK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_IOR}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();if(Q.ior=W.ior!==void 0?W.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class cK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.specularIntensity=W.specularFactor!==void 0?W.specularFactor:1,W.specularTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularIntensityMap",W.specularTexture));let Z=W.specularColorFactor||[1,1,1];if(Q.specularColor=new P0().setRGB(Z[0],Z[1],Z[2],Z6),W.specularColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularColorMap",W.specularColorTexture,$6));return Promise.all($)}}class nK{constructor(J){this.parser=J,this.name=l0.EXT_MATERIALS_BUMP}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.bumpScale=W.bumpFactor!==void 0?W.bumpFactor:1,W.bumpTexture!==void 0)$.push(this.parser.assignTexture(Q,"bumpMap",W.bumpTexture));return Promise.all($)}}class sK{constructor(J){this.parser=J,this.name=l0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return E8(this.parser,J,this.name)!==null?r8:null}extendMaterialParams(J,Q){let W=E8(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.anisotropyStrength!==void 0)Q.anisotropy=W.anisotropyStrength;if(W.anisotropyRotation!==void 0)Q.anisotropyRotation=W.anisotropyRotation;if(W.anisotropyTexture!==void 0)$.push(this.parser.assignTexture(Q,"anisotropyMap",W.anisotropyTexture));return Promise.all($)}}class iK{constructor(J){this.parser=J,this.name=l0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,W=Q.json,$=W.textures[J];if(!$.extensions||!$.extensions[this.name])return null;let Z=$.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if(W.extensionsRequired&&W.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class oK{constructor(J){this.parser=J,this.name=l0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class aK{constructor(J){this.parser=J,this.name=l0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class L${constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,W=Q.bufferViews[J];if(W.extensions&&W.extensions[this.name]){let $=W.extensions[this.name],Z=this.parser.getDependency("buffer",$.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=$.byteOffset||0,X=$.byteLength||0,U=$.count,G=$.byteStride,E=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,E,$.mode,$.filter).then(function(q){return q.buffer});else return K.ready.then(function(){let q=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(q),U,G,E,$.mode,$.filter),q})})}else return null}}class rK{constructor(J){this.name=l0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,W=Q.nodes[J];if(!W.extensions||!W.extensions[this.name]||W.mesh===void 0)return null;let $=Q.meshes[W.mesh];for(let X of $.primitives)if(X.mode!==q6.TRIANGLES&&X.mode!==q6.TRIANGLE_STRIP&&X.mode!==q6.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=W.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],E=X[0].count,q=[];for(let N of G){let O=new v0,V=new v,F=new X8,R=new v(1,1,1),z=new AJ(N.geometry,N.material,E);for(let D=0;D<E;D++){if(Y.TRANSLATION)V.fromBufferAttribute(Y.TRANSLATION,D);if(Y.ROTATION)F.fromBufferAttribute(Y.ROTATION,D);if(Y.SCALE)R.fromBufferAttribute(Y.SCALE,D);z.setMatrixAt(D,O.compose(V,F,R))}let w=null;for(let D in Y)if(D==="_COLOR_0"){let C=Y[D];z.instanceColor=new Y7(C.array,C.itemSize,C.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(w===null){let P=z.geometry;w=new M8,w.name=P.name;for(let M in P.attributes)w.setAttribute(M,P.attributes[M]);for(let M in P.morphAttributes)w.morphAttributes[M]=P.morphAttributes[M];if(P.index!==null)w.setIndex(P.index);w.morphTargetsRelative=P.morphTargetsRelative;for(let M of P.groups)w.addGroup(M.start,M.count,M.materialIndex);if(P.boundingBox!==null)w.boundingBox=P.boundingBox.clone();if(P.boundingSphere!==null)w.boundingSphere=P.boundingSphere.clone();w.drawRange.start=P.drawRange.start,w.drawRange.count=P.drawRange.count,w.userData=Object.assign({},P.userData),z.geometry=w}let C=Y[D];w.setAttribute(D,new Y7(C.array,C.itemSize,C.normalized))}W8.prototype.copy.call(z,N),this.parser.assignFinalMaterial(z),q.push(z)}if(U.isGroup)return U.clear(),U.add(...q),U;return q[0]})}}var tK="glTF",P1=12,TK={JSON:1313821514,BIN:5130562};class eK{constructor(J){this.name=l0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,P1),W=new TextDecoder;if(this.header={magic:W.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==tK)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let $=this.header.length-P1,Z=new DataView(J,P1),K=0;while(K<$){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===TK.JSON){let X=new Uint8Array(J,P1+K,H);this.content=W.decode(X)}else if(Y===TK.BIN){let X=P1+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class JH{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=l0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let W=this.json,$=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let G=k$[U]||U.toLowerCase();H[G]=K[U]}for(let U in J.attributes){let G=k$[U]||U.toLowerCase();if(K[U]!==void 0){let E=W.accessors[J.attributes[U]],q=h9[E.componentType];X[G]=q.name,Y[G]=E.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,E){$.decodeDracoFile(U,function(q){for(let N in q.attributes){let O=q.attributes[N],V=Y[N];if(V!==void 0)O.normalized=V}G(q)},H,X,Z6,E)})})}}class QH{constructor(){this.name=l0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let W=Math.cos(J.rotation),$=Math.sin(J.rotation);J.matrix.set(J.repeat.x*W,J.repeat.y*$,J.offset.x,-J.repeat.x*$,J.repeat.y*W,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class WH{constructor(){this.name=l0.KHR_MESH_QUANTIZATION}}class B$ extends a6{constructor(J,Q,W,$){super(J,Q,W,$)}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$*3+$;for(let K=0;K!==$;K++)Q[K]=W[Z+K];return Q}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=$-Q,G=(W-Q)/U,E=G*G,q=E*G,N=J*X,O=N-X,V=-2*q+3*E,F=q-E,R=1-V,z=F-E+G;for(let w=0;w!==H;w++){let D=K[O+w+H],C=K[O+w+Y]*U,P=K[N+w+H],M=K[N+w]*U;Z[w]=R*D+z*C+V*P+F*M}return Z}}var Vq=new X8;class $H extends B${interpolate_(J,Q,W,$){let Z=super.interpolate_(J,Q,W,$);return Vq.fromArray(Z).normalize().toArray(Z),Z}}var q6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},h9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},SK={9728:V6,9729:b8,9984:NJ,9985:B9,9986:b7,9987:D6},jK={33071:D9,33648:qJ,10497:V9},O$={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},k$={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},B7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dq={CUBICSPLINE:void 0,LINEAR:VJ,STEP:wW},R$={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new N7({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:X7});return J.DefaultMaterial}function n7(J,Q,W){for(let $ in W.extensions)if(J[$]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[$]=W.extensions[$]}function y6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function zq(J,Q,W){let $=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(E.POSITION!==void 0)$=!0;if(E.NORMAL!==void 0)Z=!0;if(E.COLOR_0!==void 0)K=!0;if($&&Z&&K)break}if(!$&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if($){let q=E.POSITION!==void 0?W.getDependency("accessor",E.POSITION):J.attributes.position;H.push(q)}if(Z){let q=E.NORMAL!==void 0?W.getDependency("accessor",E.NORMAL):J.attributes.normal;Y.push(q)}if(K){let q=E.COLOR_0!==void 0?W.getDependency("accessor",E.COLOR_0):J.attributes.color;X.push(q)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],E=U[1],q=U[2];if($)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=E;if(K)J.morphAttributes.color=q;return J.morphTargetsRelative=!0,J})}function wq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let W=0,$=Q.weights.length;W<$;W++)J.morphTargetInfluences[W]=Q.weights[W];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let W=Q.extras.targetNames;if(J.morphTargetInfluences.length===W.length){J.morphTargetDictionary={};for(let $=0,Z=W.length;$<Z;$++)J.morphTargetDictionary[W[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _q(J){let Q,W=J.extensions&&J.extensions[l0.KHR_DRACO_MESH_COMPRESSION];if(W)Q="draco:"+W.bufferView+":"+W.indices+":"+M$(W.attributes);else Q=J.indices+":"+M$(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let $=0,Z=J.targets.length;$<Z;$++)Q+=":"+M$(J.targets[$]);return Q}function M$(J){let Q="",W=Object.keys(J).sort();for(let $=0,Z=W.length;$<Z;$++)Q+=W[$]+":"+J[W[$]]+";";return Q}function V$(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Pq=new v0;class ZH{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new kq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let W=!1,$=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;W=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);$=W&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||W&&$<17||Z&&K<98)this.textureLoader=new gJ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new dJ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new k1(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let W=this,$=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([W.getDependencies("scene"),W.getDependencies("animation"),W.getDependencies("camera")])}).then(function(K){let H={scene:K[0][$.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:$.asset,parser:W,userData:{}};return n7(Z,H,$),y6(H,$),Promise.all(W._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],W=this.json.meshes||[];for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let $=0,Z=J.length;$<Z;$++){let K=J[$];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)W[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,W){if(J.refs[Q]<=1)return W;let $=W.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z(W,$),$.name+="_instance_"+J.uses[Q]++,$}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let W=0;W<Q.length;W++){let $=J(Q[W]);if($)return $}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let W=[];for(let $=0;$<Q.length;$++){let Z=J(Q[$]);if(Z)W.push(Z)}return W}getDependency(J,Q){let W=J+":"+Q,$=this.cache.get(W);if(!$){switch(J){case"scene":$=this.loadScene(Q);break;case"node":$=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":$=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":$=this.loadAccessor(Q);break;case"bufferView":$=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":$=this.loadBuffer(Q);break;case"material":$=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":$=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":$=this.loadSkin(Q);break;case"animation":$=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":$=this.loadCamera(Q);break;default:if($=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!$)throw Error("Unknown type: "+J);break}this.cache.add(W,$)}return $}getDependencies(J){let Q=this.cache.get(J);if(!Q){let W=this,$=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all($.map(function(Z,K){return W.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],W=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[l0.KHR_BINARY_GLTF].body);let $=this.options;return new Promise(function(Z,K){W.load(L7.resolveURL(Q.uri,$.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function(W){let $=Q.byteLength||0,Z=Q.byteOffset||0;return W.slice(Z,Z+$)})}loadAccessor(J){let Q=this,W=this.json,$=this.json.accessors[J];if($.bufferView===void 0&&$.sparse===void 0){let K=O$[$.type],H=h9[$.componentType],Y=$.normalized===!0,X=new H($.count*K);return Promise.resolve(new A8(X,K,Y))}let Z=[];if($.bufferView!==void 0)Z.push(this.getDependency("bufferView",$.bufferView));else Z.push(null);if($.sparse!==void 0)Z.push(this.getDependency("bufferView",$.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",$.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=O$[$.type],X=h9[$.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,E=$.byteOffset||0,q=$.bufferView!==void 0?W.bufferViews[$.bufferView].byteStride:void 0,N=$.normalized===!0,O,V;if(q&&q!==G){let F=Math.floor(E/q),R="InterleavedBuffer:"+$.bufferView+":"+$.componentType+":"+F+":"+$.count,z=Q.cache.get(R);if(!z)O=new X(H,F*q,$.count*q/U),z=new _9(O,q/U),Q.cache.add(R,z);V=new H7(z,Y,E%q/U,N)}else{if(H===null)O=new X($.count*Y);else O=new X(H,E,$.count*Y);V=new A8(O,Y,N)}if($.sparse!==void 0){let F=O$.SCALAR,R=h9[$.sparse.indices.componentType],z=$.sparse.indices.byteOffset||0,w=$.sparse.values.byteOffset||0,D=new R(K[1],z,$.sparse.count*F),C=new X(K[2],w,$.sparse.count*Y);if(H!==null)V=new A8(V.array.slice(),V.itemSize,V.normalized);V.normalized=!1;for(let P=0,M=D.length;P<M;P++){let B=D[P];if(V.setX(B,C[P*Y]),Y>=2)V.setY(B,C[P*Y+1]);if(Y>=3)V.setZ(B,C[P*Y+2]);if(Y>=4)V.setW(B,C[P*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}V.normalized=N}return V})}loadTexture(J){let Q=this.json,W=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=W.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,W){let $=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,W).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let E=(Z.samplers||{})[K.sampler]||{};return U.magFilter=SK[E.magFilter]||b8,U.minFilter=SK[E.minFilter]||D6,U.wrapS=jK[E.wrapS]||V9,U.wrapT=jK[E.wrapT]||V9,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==V6&&U.minFilter!==b8,$.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let W=this,$=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((E)=>E.clone());let K=$.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=W.getDependency("bufferView",K.bufferView).then(function(E){return new Promise(function(q,N){Q.parse(E,q,N)})});else{if(K.bufferView!==void 0)Y=W.getDependency("bufferView",K.bufferView).then(function(E){X=!0;let q=new Blob([E],{type:K.mimeType});return Y=H.createObjectURL(q),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(E){return new Promise(function(q,N){let O=q;if(Q.isImageBitmapLoader===!0)O=function(V){let F=new G8(V);F.needsUpdate=!0,q(F)};Q.load(L7.resolveURL(E,Z.path),O,void 0,N)})})}let G=U.then(function(E){if(X===!0)H.revokeObjectURL(Y);return y6(E,K),E.userData.mimeType=K.mimeType||Cq(K.uri),E}).catch(function(E){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),E});return this.sourceCache[J]=G,G}assignTexture(J,Q,W,$){let Z=this;return this.getDependency("texture",W.index).then(function(K){if(!K)return null;if(W.texCoord!==void 0&&W.texCoord>0)K=K.clone(),K.channel=W.texCoord;if(Z.extensions[l0.KHR_TEXTURE_TRANSFORM]){let H=W.extensions!==void 0?W.extensions[l0.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[l0.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if($!==void 0)K.colorSpace=$;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:W}=J,$=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new O1,a8.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);W=Y}else if(J.isLine){let H="LineBasicMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new F1,a8.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,this.cache.add(H,Y);W=Y}if($||Z||K){let H="ClonedMaterial:"+W.uuid+":";if($)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=W.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if($){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get(W))}W=Y}J.material=W}getMaterialType(){return N7}loadMaterial(J){let Q=this,W=this.json,$=this.extensions,Z=W.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[l0.KHR_MATERIALS_UNLIT]){let G=$[l0.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),X.push(G.extendParams(H,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(H.color=new P0(1,1,1),H.opacity=1,Array.isArray(G.baseColorFactor)){let E=G.baseColorFactor;H.color.setRGB(E[0],E[1],E[2],Z6),H.opacity=E[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",G.baseColorTexture,$6));if(H.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,H.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(E){return E.getMaterialType&&E.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(E){return E.extendMaterialParams&&E.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=i8;let U=Z.alphaMode||R$.OPAQUE;if(U===R$.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===R$.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==G6){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new S0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;H.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==G6){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==G6){let G=Z.emissiveFactor;H.emissive=new P0().setRGB(G[0],G[1],G[2],Z6)}if(Z.emissiveTexture!==void 0&&K!==G6)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,$6));return Promise.all(X).then(function(){let G=new K(H);if(Z.name)G.name=Z.name;if(y6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)n7($,G,Z);return G})}createUniqueName(J){let Q=i0.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,W=this.extensions,$=this.primitiveCache;function Z(H){return W[l0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return vK(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=_q(X),G=$[U];if(G)K.push(G.promise);else{let E;if(X.extensions&&X.extensions[l0.KHR_DRACO_MESH_COMPRESSION])E=Z(X);else E=vK(new M8,X,Q);if(X.mode===q6.TRIANGLE_STRIP)E=E.then((q)=>F$(q,Y1));else if(X.mode===q6.TRIANGLE_FAN)E=E.then((q)=>F$(q,w9));$[U]={primitive:X,promise:E},K.push(E)}}return Promise.all(K)}loadMesh(J){let Q=this,W=this.json,$=this.extensions,Z=W.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?Bq(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let q=0,N=U.length;q<N;q++){let O=U[q],V=K[q],F,R=X[q];if(V.mode===q6.TRIANGLES||V.mode===q6.TRIANGLE_STRIP||V.mode===q6.TRIANGLE_FAN||V.mode===void 0){let z=Z.isSkinnedMesh===!0,w=O.hasAttribute("skinIndex")&&O.hasAttribute("skinWeight");if(z&&w===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(F=z&&w?new IJ(O,R):new C8(O,R),F.isSkinnedMesh===!0)F.normalizeSkinWeights()}else if(V.mode===q6.LINES)F=new SJ(O,R);else if(V.mode===q6.LINE_STRIP)F=new P9(O,R);else if(V.mode===q6.LINE_LOOP)F=new jJ(O,R);else if(V.mode===q6.POINTS)F=new vJ(O,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+V.mode);if(Object.keys(F.geometry.morphAttributes).length>0)wq(F,Z);if(F.name=Q.createUniqueName(Z.name||"mesh_"+J),y6(F,Z),V.extensions)n7($,F,V);Q.assignFinalMaterial(F),G.push(F)}for(let q=0,N=G.length;q<N;q++)Q.associations.set(G[q],{meshes:J,primitives:q});if(G.length===1){if(Z.extensions)n7($,G[0],Z);return G[0]}let E=new m8;if(Z.extensions)n7($,E,Z);Q.associations.set(E,{meshes:J});for(let q=0,N=G.length;q<N;q++)E.add(G[q]);return E})}loadCamera(J){let Q,W=this.json.cameras[J],$=W[W.type];if(!$){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(W.type==="perspective")Q=new _8(T6.radToDeg($.yfov),$.aspectRatio||1,$.znear||1,$.zfar||2000000);else if(W.type==="orthographic")Q=new S9(-$.xmag,$.xmag,$.ymag,-$.ymag,$.znear,$.zfar);if(W.name)Q.name=this.createUniqueName(W.name);return y6(Q,W),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],W=[];for(let $=0,Z=Q.joints.length;$<Z;$++)W.push(this._loadNodeShallow(Q.joints[$]));if(Q.inverseBindMatrices!==void 0)W.push(this.getDependency("accessor",Q.inverseBindMatrices));else W.push(null);return Promise.all(W).then(function($){let Z=$.pop(),K=$,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let G=K[X];if(G){H.push(G);let E=new v0;if(Z!==null)E.fromArray(Z.array,X*16);Y.push(E)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new N1(H,Y)})}loadAnimation(J){let Q=this.json,W=this,$=Q.animations[J],Z=$.name?$.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let G=0,E=$.channels.length;G<E;G++){let q=$.channels[G],N=$.samplers[q.sampler],O=q.target,V=O.node,F=$.parameters!==void 0?$.parameters[N.input]:N.input,R=$.parameters!==void 0?$.parameters[N.output]:N.output;if(O.node===void 0)continue;K.push(this.getDependency("node",V)),H.push(this.getDependency("accessor",F)),Y.push(this.getDependency("accessor",R)),X.push(N),U.push(O)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let E=G[0],q=G[1],N=G[2],O=G[3],V=G[4],F=[];for(let z=0,w=E.length;z<w;z++){let D=E[z],C=q[z],P=N[z],M=O[z],B=V[z];if(D===void 0)continue;if(D.updateMatrix)D.updateMatrix();let j=W._createAnimationTracks(D,C,P,M,B);if(j)for(let p=0;p<j.length;p++)F.push(j[p])}let R=new O9(Z,void 0,F);return y6(R,$),R})}createNodeMesh(J){let Q=this.json,W=this,$=Q.nodes[J];if($.mesh===void 0)return null;return W.getDependency("mesh",$.mesh).then(function(Z){let K=W._getNodeRef(W.meshCache,$.mesh,Z);if($.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=$.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=$.weights[Y]});return K})}loadNode(J){let Q=this.json,W=this,$=Q.nodes[J],Z=W._loadNodeShallow(J),K=[],H=$.children||[];for(let X=0,U=H.length;X<U;X++)K.push(W.getDependency("node",H[X]));let Y=$.skin===void 0?Promise.resolve(null):W.getDependency("skin",$.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],G=X[1],E=X[2];if(E!==null)U.traverse(function(q){if(!q.isSkinnedMesh)return;q.bind(E,Pq)});for(let q=0,N=G.length;q<N;q++)U.add(G[q]);if(U.userData.pivot!==void 0&&G.length>0){let q=U.userData.pivot,N=G[0];U.pivot=new v().fromArray(q),U.position.x-=q[0],U.position.y-=q[1],U.position.z-=q[2],N.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,W=this.extensions,$=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?$.createUniqueName(Z.name):"",H=[],Y=$._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push($.getDependency("camera",Z.camera).then(function(X){return $._getNodeRef($.cameraCache,Z.camera,X)}));return $._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new E1;else if(X.length>1)U=new m8;else if(X.length===1)U=X[0];else U=new W8;if(U!==X[0])for(let G=0,E=X.length;G<E;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(y6(U,Z),Z.extensions)n7(W,U,Z);if(Z.matrix!==void 0){let G=new v0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!$.associations.has(U))$.associations.set(U,{});else if(Z.mesh!==void 0&&$.meshCache.refs[Z.mesh]>1){let G=$.associations.get(U);$.associations.set(U,{...G})}return $.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,W=this.json.scenes[J],$=this,Z=new m8;if(W.name)Z.name=$.createUniqueName(W.name);if(y6(Z,W),W.extensions)n7(Q,Z,W);let K=W.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push($.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let E=Y[U];if(E.parent!==null)Z.add(IK(E));else Z.add(E)}let X=(U)=>{let G=new Map;for(let[E,q]of $.associations)if(E instanceof a8||E instanceof G8)G.set(E,q);return U.traverse((E)=>{let q=$.associations.get(E);if(q!=null)G.set(E,q)}),G};return $.associations=X(Z),Z})}_createAnimationTracks(J,Q,W,$,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(q){if(q.morphTargetInfluences)Y.push(q.name?q.name:q.uuid)}if(B7[Z.path]===B7.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(B7[Z.path]){case B7.weights:U=O7;break;case B7.rotation:U=R7;break;case B7.translation:case B7.scale:U=d7;break;default:switch(W.itemSize){case 1:U=O7;break;case 2:case 3:default:U=d7;break}break}let G=$.interpolation!==void 0?Dq[$.interpolation]:VJ,E=this._getArrayFromAccessor(W);for(let q=0,N=Y.length;q<N;q++){let O=new U(Y[q]+"."+B7[Z.path],Q.array,E,G);if($.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(O);K.push(O)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let W=V$(Q.constructor),$=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)$[Z]=Q[Z]*W;Q=$}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function(W){return new(this instanceof R7?$H:B$)(this.times,this.values,this.getValueSize()/3,W)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Iq(J,Q,W){let $=Q.attributes,Z=new o8;if($.POSITION!==void 0){let Y=W.json.accessors[$.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new v(X[0],X[1],X[2]),new v(U[0],U[1],U[2])),Y.normalized){let G=V$(h9[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new v,X=new v;for(let U=0,G=K.length;U<G;U++){let E=K[U];if(E.POSITION!==void 0){let q=W.json.accessors[E.POSITION],N=q.min,O=q.max;if(N!==void 0&&O!==void 0){if(X.setX(Math.max(Math.abs(N[0]),Math.abs(O[0]))),X.setY(Math.max(Math.abs(N[1]),Math.abs(O[1]))),X.setZ(Math.max(Math.abs(N[2]),Math.abs(O[2]))),q.normalized){let V=V$(h9[q.componentType]);X.multiplyScalar(V)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new K6;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function vK(J,Q,W){let $=Q.attributes,Z=[];function K(H,Y){return W.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in $){let Y=k$[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K($[H],Y))}if(Q.indices!==void 0&&!J.index){let H=W.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if(p0.workingColorSpace!==Z6&&"COLOR_0"in $)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${p0.workingColorSpace}" not supported.`);return y6(J,Q),Iq(J,Q,W),Promise.all(Z).then(function(){return Q.targets!==void 0?zq(J,Q.targets,W):J})}class z${constructor({assets:J={},width:Q=360,height:W=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=W,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",W=`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let E=new Image;E.src=this.assets[X]??`spatial/faces/${X}.png`,await E.decode();let q=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,q),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,E),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,W=3){this.active={name:J,start:Q,duration:W}}step({time:J=0,emotion:Q=null,pointer:W=[0,0],paused:$=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",E=Y?.duration??1/0,q=(D)=>{return D=Math.max(0,Math.min(1,D)),D*D*(3-2*D)},N=Y?q(U/0.17)*q((E-U)/0.23):0,O={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))O.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))O.smile=1;if(["warm","welcome"].includes(G))O.smile=0.55,O.brow=0.08;if(G==="lipbite")O.mouth=0.035,O.grimace=0.06;if(G==="squint")O.brow=0.3;if(G==="smirk")O.smile=0.65,O.brow=0.8;if(G==="wink")O.smile=0.6,O.brow=0.3;if(G==="focused")O.brow=0.15;if(G==="pondering")O.brow=0.42,O.mouth=0.08;if(G==="relieved")O.smile=0.36,O.brow=0.1;if(G==="skeptical")O.brow=0.72,O.smile=0.08;if(G==="startled")O.brow=0.32,O.mouth=0.55;if(G==="yawn")O.mouth=0.75;if(G==="laugh")O.smile=0.85,O.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))O.brow=0.15,O.smile=0.15;if(G==="parted")O.mouth=0.38;if(G==="open")O.mouth=1;if(["speech","conversation","talking"].includes(G)){let D=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],C=U*6%D.length,P=Math.floor(C),M=q(C-P);O.mouth=D[P]*(1-M)+D[(P+1)%D.length]*M}if(G==="tonguetip")O.tongue=0.38;if(G==="tongue")O.tongue=1;if(["sour","annoyed"].includes(G))O.grimace=1;if(G==="disagree")O.brow=0.32,O.grimace=0.3;let V=$?0:1-Math.exp(-X*17);for(let D of["brow","smile","mouth","tongue","grimace"])this.values[D]+=(O[D]*N-this.values[D])*V;if(this.values.gx+=(Math.max(-1,Math.min(1,W[0]??0))*4.5-this.values.gx)*V,this.values.gy+=(Math.max(-1,Math.min(1,W[1]??0))*2.8-this.values.gy)*V,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let F=(J-this.blinkStart)/0.27,R=F<0||F>1?0:F<0.35?q(F/0.35):1-q((F-0.35)/0.65),z=this.gl;z.useProgram(this.program),z.viewport(0,0,this.canvas.width,this.canvas.height),z.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let w=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?N*0.65:G==="drowsy"?N*0.45:G==="squint"?N*0.35:0;if(z.uniform1f(this.u.blink,H?1:Z?0:Math.max(w,R)),this.u.wink!==void 0)z.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*N:0);for(let D of["brow","smile","mouth","tongue","grimace"])z.uniform1f(this.u[D],this.values[D]);if(this.u.lipbite!==void 0)z.uniform1f(this.u.lipbite,G==="lipbite"?N:0);return z.drawArrays(z.TRIANGLE_STRIP,0,4),this.state={name:G,blink:R,...this.values},this.state}}async function KH(){this.faceTexture=new I9(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=$6;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new G8(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=$6,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse((W)=>{if(W.isBone&&W.name==="head")this.head=W,this.restHeadWorld=W.getWorldQuaternion(new X8);if(!W.isMesh)return;if(!W.geometry.attributes._eira_face)return;Q++;let $=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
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
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};W.material=Array.isArray(W.material)?W.material.map($):$(W.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var HH={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var tJ=T6.clamp;class w${constructor(){this.root=new m8,this.rig=new m8,this.root.add(this.rig),this.clock=0,this.look=new S0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),W=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),$=new Response(W).arrayBuffer().then((G)=>new D$().parseAsync(G,""));this.face=new z$({assets:J});let[Z]=await Promise.all([$,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((G)=>{if(G.isBone)K[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new P0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new o8().setFromObject(this.model),Y=H.getCenter(new v),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new uJ(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,E]of Object.entries(HH.pose)){let q=U.tracks.find((N)=>N.name===G+".quaternion");if(q)for(let N=0;N<q.values.length;N+=4)q.values.set(E,N)}await KH.call(this),this.fingers=Object.values(K).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:K[G],base:K[G].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action){let W=J==="Walking"||J==="Running"?0.133:0.234;this.action.fadeOut(W),Q.fadeIn(W)}this.action=Q,this.active=J}say(J="warm",Q=3,W=!0){if(!this.ready)return;this.talkUntil=W?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,W,$){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="run"?"Running":Q==="jump"?"Arm_Stretch":Q==="kneel"?"Floor_Kneel":Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(H),this.arms.forEach((G)=>G.bone.quaternion.copy(G.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase);let Y=Q==="walk"?tJ((this.stride||1.56)/1.56,0.075,1.8):Q==="run"?tJ(this.stride/3.45,0.75,1.32):Q==="jump"?0.74:1;this.action.setEffectiveTimeScale(Y),this.mixer.update(J),this.arms.forEach((G)=>G.base.copy(G.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[G,E]of this.fingers)G.quaternion.copy(E);this.look.lerp(new S0(tJ(W,-1,1),tJ($,-1,1)),1-Math.exp(-J*5));let{x:X,y:U}=this.look;if(this.head.quaternion.multiply(new X8().setFromEuler(new X6(U*0.14,X*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new X8().setFromEuler(new X6(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:G,side:E,weight:q}=this.reach,N=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[O]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(O.name))O.rotateX(O.name.includes("_02_")?0.99:0.604)}if(N$(N["upperarm_"+E],N["lowerarm_"+E],N["hand_"+E],G,this.reach.pole||new v(E==="r"?-0.3:0.3,-1,0),q),this.reach.open){let{hand_r:O,middle_01_r:V}=N,F=O.getWorldPosition(new v).add(new v(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new X8)));C1(O,V,F,0.807*q)}}if(Q==="sit"){let G=this.bones;this.root.updateWorldMatrix(!0,!0);for(let E of["r","l"]){let q=E==="r"?-1:1,N=this.root.localToWorld(new v(q*0.146,0.642,0.247));N$(G["upperarm_"+E],G["lowerarm_"+E],G["hand_"+E],N,new v(q*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new X8)),0.985);let O=this.root.localToWorld(new v(q*0.092,0.633,0.374));C1(G["hand_"+E],G["middle_01_"+E],O,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[X,U],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var f9=Math.PI,XH=2*f9,b9=(J,Q=0,W=0,$=0)=>{let Z=new m8;return Z.position.set(Q,W,$),J?.add(Z),Z};function eJ(J,Q,W){let $=document.createElement("canvas");$.width=J,$.height=Q,W($.getContext("2d"),J,Q);let Z=new I9($);return Z.colorSpace=$6,Z.anisotropy=4,Z}var YH=68573,V8=()=>(YH=YH*16807%2147483647)/2147483647;function _$(J=!1){return eJ(1024,256,(Q,W,$)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,W,$);for(let Z=0;Z<2000;Z++){let K=V8()*W*1.6-0.6*W,H=V8()*$;Q.strokeStyle=V8()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+V8()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+V8()*680,H+V8()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=V8()>0.5?"#ffcd812a":"#21091730",Q.fillRect(V8()*W,V8()*$,V8()*5,V8()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(V8()*W,V8()*$),Q.scale(4,1),Q.rotate(V8()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,XH),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function UH(){let J=eJ(512,256,(Q,W,$)=>{let Z=Q.createLinearGradient(0,0,0,$);for(let[K,H]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,H);Q.fillStyle=Z,Q.fillRect(0,0,W,$);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(V8()*W,50+V8()*55,2+V8()*26,10+V8()*65)});return J.mapping=k9,J}var P8=(J,Q=0,W=0.62,$=null)=>new N7({color:J,metalness:Q,roughness:W,map:$}),I1=(J)=>new G6({color:J}),d8={gold:P8(16760661,0.72,0.24),brass:P8(11954737,0.68,0.31),rim:P8(16770723,0.67,0.23),iron:P8(2503493,0.54,0.39),black:P8(1054754,0.26,0.56),silver:P8(10928325,0.74,0.29),teal:P8(554870,0.38,0.28),jade:P8(3253911,0.32,0.32),blue:P8(1324104,0.37,0.31),tire:P8(1907750,0.13,0.86),rust:P8(13258800,0.26,0.35),cream:P8(16768419,0.12,0.58),mint:I1(9306078),light:I1(16773047),plank:P8(16777215,0.08,0.56,_$(!0)),dark:P8(14336186,0.12,0.48,_$()),deck:P8(10261667,0.2,0.39,_$()),rope:P8(10054729),wine:P8(5972017,0.16,0.76)},C$=new Map;function A1(J,Q){if(!C$.has(J))C$.set(J,Q());return C$.get(J)}var z7=(J,Q,W,$=0,Z=0,K=0)=>{let H=new C8(Q,W);return J.add(H),H.position.set($,Z,K),H.castShadow=!W.transparent,H.receiveShadow=!0,H};function T1(J,Q,W,$,Z,K,H,Y,X=0){let U=A1(["b",K,H,Y,X].join(),()=>{let G=X?4:1,E=new q7(K,H,Y,G,G,G);if(!X)return E;X=Math.min(K/2,H/2,Y/2,X);let q=E.attributes.position,N=E.attributes.normal,O=new v,V=new v(K/2-X,H/2-X,Y/2-X),F=V.clone().negate();for(let R=0;R<q.count;R++){O.fromBufferAttribute(q,R);let z=O.clone().clamp(F,V),w=O.sub(z).normalize();z.addScaledVector(w,X),q.setXYZ(R,z.x,z.y,z.z),N.setXYZ(R,w.x,w.y,w.z)}return E});return z7(J,U,Q,W,$,Z)}function h6(J,Q,W,$,Z,K,H,Y="y",X=K,U=24){let G=z7(J,A1(["c",K,H,X,U].join(),()=>new M1(X,K,H,U)),Q,W,$,Z);if(Y==="z")G.rotation.x=f9/2;if(Y==="x")G.rotation.z=-f9/2;return G}function x9(J,Q,W,$,Z,K,H,Y="z",X=XH){let U=z7(J,A1(["t",K,H,X].join(),()=>new L1(K,H,K>0.6?8:6,K>4?84:K>1?48:K>0.35?24:16,X)),Q,W,$,Z);if(Y==="x")U.rotation.y=f9/2;if(Y==="y")U.rotation.x=f9/2;return U}function GH(J,Q,W,$,Z,K,H=K,Y=K){let X=z7(J,A1("s",()=>new l7(1,16,11)),Q,W,$,Z);return X.scale.set(K,H,Y),X}function EH(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),W=new Map,$=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=W.get(Z.material)||[],H=Z.geometry.clone();if(!H.index)H.setIndex(Array.from({length:H.attributes.position.count},(Y,X)=>X));H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),W.set(Z.material,K),$.push(Z)});for(let Z of $)Z.removeFromParent();for(let[Z,K]of W){let H=PK(K);for(let X of K)X.dispose();let Y=z7(J,H,Z);Y.userData.baked=!0}return J}var qH=eJ(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[W,$]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop(W,"rgba(255,255,255,"+$+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function P$(J,Q,W,$,Z,K=16752951,H=0.55){let Y=new PJ(new G1({map:qH,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:Z1}));return Y.position.set(Q,W,$),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var Tq=new G6({map:qH,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function NH(J,Q,W,$,Z,K){let H=z7(J,A1("shade",()=>new o6(1,1)),Tq,Q,W,$);return H.scale.set(Z,K,1),H.rotation.x=-f9/2,H}var Sq=`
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
`,FH=Sq+`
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
`;class I${constructor(J){let Q=this.u={time:{value:0},dawn:{value:0},moon:{value:v6(0.33,0.31,-1).normalize()},aperture:{value:0},surge:{value:0},basin:{value:0}},W=new C8(new l7(246,28,21),new E6({uniforms:Q,side:f8,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){ dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:FH+`varying vec3 dir;void main(){gl_FragColor=vec4(air(normalize(dir)),1.);
     #include <colorspace_fragment>
    }`}));W.frustumCulled=!1,W.renderOrder=-5,J.add(W);let $=(Z,K,H,Y,X)=>{let U=Y===1?new R1(K,180):new o6(K*2,K*2,X,X);U.rotateX(-c7/2);let G=U.attributes.position,E=[];for(let O=0;O<G.count;O++){let V=G.getX(O),F=G.getZ(O);E.push(0)}U.setAttribute("level",new e0(E,1));let q=new E6({uniforms:{...Q,kind:{value:Y}},side:i8,vertexShader:`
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
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:FH+`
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
        }`}),N=z7(Z,U,q,0,H,0);return N.castShadow=!1,N.frustumCulled=!1,N};this.sea=$(J,179,-3.82,0,158)}show(J){let Q=this.u,W=J.rise;Q.time.value=J.time*0.69,Q.dawn.value=W,Q.moon.value.set(0.31-0.13*W,0.31-0.121*W,-1).normalize()}}var{brass:A$,gold:OH,iron:jq,rim:vq,light:yq}=d8,hq=I1(6619119);function S1(J,Q,W,$,Z,K,H){let Y=new T9(Z,K,H,1.77);return Y.position.set(Q,W,$),J.add(Y),Y}function T$(J,Q,W,$,Z=1,K=yq){let H=b9(J,Q,W,$);H.scale.setScalar(Z),h6(H,A$,0,0.099,0,0.211,0.19,"y",0.146,8),h6(H,jq,0,0.39,0,0.09,0.43,"y",0.054,8),h6(H,OH,0,0.64,0,0.109,0.123,"y",0.189,8),h6(H,K,0,0.968,0,0.195,0.49,"y",0.217,8);for(let Y=0;Y<8;Y++){let X=Y*c7/4;h6(H,A$,0.211*V7(X),0.95,0.211*u7(X),0.016,0.587,"y",0.016,6)}return h6(H,A$,0,1.26,0,0.283,0.138,"y",0.074,8),x9(H,vq,0,0.729,0,0.21,0.023,"y"),GH(H,OH,0,1.391,0,0.044,0.111,0.044),P$(H,0,1,0.08,2.38,K===hq?3336447:16751925,0.86),H}function fq(J){let Q=b9(J);T1(Q,d8.iron,0,-0.32,0,7.46,0.48,14.74);for(let W=-24;W<=24;W++){T1(Q,W%5?d8.deck:d8.dark,0,-0.055,W*0.3,7.38,0.11,0.286);for(let $ of[-1,1])h6(Q,d8.gold,$*2.9,0.003,W*0.3,0.024,0.01,"y",0.024,8)}for(let W of[-1,1]){for(let $ of[1.8,1.86])T1(Q,d8.brass,W*$,0.004,0,0.026,0.008,14.62);for(let $ of[0.33,0.68,0.94])T1(Q,$>0.9?d8.gold:d8.iron,W*3.55,$,0,0.068,0.07,14.5);for(let $=-4;$<=4;$++){let Z=1.77*$;if(h6(Q,d8.iron,W*3.55,0.16,Z,0.079,1.78),$%2===0)T$(Q,W*3.55,1.03,Z,0.79)}}for(let W of[2.4,2.56])x9(Q,d8.brass,0,0.014,0,W,0.024,"y");for(let W=-2;W<=2;W++){let $=b9(Q,0,0.02,1.49*W);$.scale.set(3.51,4.58,1),x9($,d8.brass,0,0,0,1,0.021,"z",c7),x9($,d8.light,0,0,0,0.973,0.004,"z",c7),T$(Q,0,3.8,1.49*W,0.565)}EH(Q),S1(J,0,3.5,0,16759912,13,9),S1(J,-2.8,2,3.5,16757832,6,6),S1(J,-2.8,2,-5.4,16757832,6,6)}class S${async init(J,Q,W){let $=this.renderer=new K$({canvas:Q,antialias:!0});$.shadowMap.enabled=!0,$.shadowMap.type=h7;let Z=this.scene=new wJ;this.cam=new _8(67,1,0.035,350),this.resize(),this.e=new w$,this.e.root.scale.setScalar(0.893),Z.add(this.e.root);let K=this.e.load(W);Z.environment=UH(),Z.environmentIntensity=0.43,this.sky=new I$(Z),this.sun=new j9(16768949,1.56),this.sun.position.set(6,12,-8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.normalBias=0.021,Object.assign(this.sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:0.1,far:40}),this.sun.shadow.camera.updateProjectionMatrix(),Z.add(this.sun,new pJ(13362687,10711685,1.53)),this.warm=S1(Z,0,1.86,2,16767662,2.1,3.8),this.contact=NH(Z,0,0.018,0,1.35,1.16),fq(Z),await K,this.update(J,0.016666666666666666),this.draw()}ratio=1;resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.fov=J<Q?78:68,this.cam.updateProjectionMatrix();let W=Math.min(devicePixelRatio,1.5,Math.sqrt(1970000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*W),Math.round(Q*W),!1)}title(J){let Q=this.cam.aspect<1;this.cam.position.set(Q?-0.85:-2.1,Q?1.31:1.55,6.32),this.cam.lookAt(Q?-0.97:-6.3+0.23*V7(J*0.27),Q?1.12:1.65,-4.4),this.e.step(0.025,"idle",0,0),this.sky.show({time:J,rise:0}),this.draw()}update(J,Q){let{cam:W,e:$}=this;W.position.copy(J.p),W.rotation.set(J.pitch,J.yaw,0,"YXZ"),$.root.position.copy(J.e.p),$.root.rotation.y=J.e.yaw,$.root.visible=Math.hypot(J.e.p.x-J.p.x,J.e.p.z-J.p.z)>0.39,$.stride=J.e.stride,$.step(Q,J.e.mode,0,0),this.contact.position.copy(J.e.p).y=0.02,this.warm.position.copy(J.e.p).add(v6(0.4,1.78,1.16).applyQuaternion($.root.quaternion)),this.sun.intensity=1.13+1.81*J.rise,this.sun.color.setHex(12049663).lerp(new P0(16763778),J.rise),this.sky.show(J)}draw(){this.renderer.render(this.scene,this.cam)}}var Z8=(J)=>document.getElementById(J),bq=window.ASSETS,t8=new G$,f6=new S$,s7=new E$,p9=Z8("world"),QQ=new Set,w7=!1,b6=!1,t6=!1,MH=!1,u8,g8,j1=matchMedia("(pointer:coarse)").matches,N6={x:0,z:0,pitch:0,yaw:0},g9=(...J)=>Number(J.some((Q)=>QQ.has(Q)));function LH(){if(w7||!MH)return;w7=!0,s7.unlock(),Z8("home").style.opacity=0,Z8("home").style.pointerEvents="none",setTimeout(()=>Z8("home").hidden=!0,1050),Z8("hud").hidden=!1,JQ=performance.now(),requestAnimationFrame(v$)}function kH(){QQ.clear(),t6=!1,u8=null,g8=null,Z8("stick").hidden=!0,N6.pitch=N6.yaw=0}function WQ(){if(!w7)return;if(b6=!b6,Z8("hud").hidden=b6,Z8("stopped").hidden=!b6,Z8("controls").textContent=j1?"Walk on the left, look on the right. Tap “Follow Eira” to reach the end of the pier.":`WASD or arrows to walk, Shift to run
Drag to look around
Space to follow Eira, E to call out
Esc to pause, M for sound`,kH(),b6)s7.ctx?.suspend();else JQ=performance.now(),s7.unlock(),requestAnimationFrame(v$)}Z8("pause").onclick=WQ;Z8("resume").onclick=WQ;Z8("start").onclick=LH;document.querySelectorAll(".fresh").forEach((J)=>J.onclick=()=>location.reload());Z8("follow").onclick=()=>t6=!t6;Z8("action").onclick=()=>t8.act();function VH(){Z8("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z '+(s7.enabled?"M16 8Q20 12 16 16M19 5Q26 12 19 19":"M16 9l6 6M22 9l-6 6")+'"/></svg>'}VH();Z8("sound").onclick=()=>{s7.switch(),VH()};window.addEventListener("keydown",(J)=>{if(J.metaKey||J.ctrlKey||J.altKey)return;let Q=J.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q))J.preventDefault();if(!w7){if(Q==="Enter"||Q==="Space")LH();return}if(!J.repeat&&Q==="Escape"){WQ();return}if(b6)return;if(QQ.add(Q),!J.repeat&&Q==="KeyE")t8.act();if(!J.repeat&&Q==="KeyM")Z8("sound").click();if(Q!=="Space")t6=!1});window.addEventListener("keyup",(J)=>QQ.delete(J.code));window.addEventListener("blur",kH);document.addEventListener("visibilitychange",()=>{if(document.hidden&&w7&&!b6)WQ()});p9.addEventListener("pointerdown",(J)=>{if(!w7||b6)return;p9.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")j1=!0;if(j1&&Q.x<innerWidth*0.45&&!g8){g8={...Q,h:0,v:0};let W=Z8("stick");W.hidden=!1,W.style.left=Q.x-52+"px",W.style.top=Q.y-52+"px",W.firstElementChild.style.transform="none",t6=!1}else if(!u8)u8=Q});p9.addEventListener("pointermove",(J)=>{if(u8&&J.pointerId===u8.id){let Q=3.35/Math.max(600,Math.min(innerWidth,innerHeight*1.52)),W=J.clientX-u8.x,$=J.clientY-u8.y;if(u8.x=J.clientX,u8.y=J.clientY,u8.d+=Math.abs(W)+Math.abs($),N6.yaw-=W*Q,N6.pitch-=$*Q,u8.d>4)t6=!1}if(g8&&J.pointerId===g8.id){let Q=J.clientX-g8.x,W=J.clientY-g8.y,$=Math.max(42,Math.hypot(Q,W));g8.h=Q/$,g8.v=-W/$,Z8("stick").firstElementChild.style.transform="translate("+g8.h*39+"px,"+-g8.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])p9.addEventListener(J,(Q)=>{if(u8&&Q.pointerId===u8.id){if(J==="pointerup"&&u8.d<7)t8.act();u8=null}if(g8&&Q.pointerId===g8.id)g8=null,Z8("stick").hidden=!0});p9.oncontextmenu=(J)=>J.preventDefault();function xq(){for(let J of t8.events)if(J.nod)f6.e.say("warm",1.5,!1);else s7.fx(J.fx);t8.events.length=0}function gq(){let J=Z8("action");J.hidden=!t8.near||!!N6.guide,J.textContent=(j1?"":"E  ·  ")+"Call out",Z8("follow").classList.toggle("on",t6),Z8("follow").textContent=t6?"Stop":"Follow Eira",Z8("guide").textContent=t8.time<7&&!t8.guiding?j1?"Walk on the left, look on the right":"WASD　 Walk　　 Drag　 Look　　 Hold Space　 Follow Eira":""}var JQ=0,RH=0,j$=0;function v$(J){if(b6)return;let Q=D7((J-JQ)*0.001,0.001,0.1);JQ=J,N6.x=g9("KeyD","ArrowRight")-g9("KeyA","ArrowLeft")+(g8?.h||0),N6.z=g9("KeyW","ArrowUp")-g9("KeyS","ArrowDown")+(g8?.v||0),N6.guide=t6||g9("Space"),N6.fast=g9("ShiftLeft","ShiftRight");let W=Math.ceil(Q*60);for(let $=0;$<W;$++)t8.tick(Q/W,N6),N6.yaw=N6.pitch=0;if(xq(),s7.tick(t8),f6.update(t8,Q),f6.draw(t8),gq(),++RH===65){let $=65000/(J-j$);if(RH=0,j$&&$<29&&f6.ratio>0.58)f6.ratio*=0.84,f6.resize();j$=J}requestAnimationFrame(v$)}async function pq(){try{let J=function(Q){if(w7)return;if(J.last&&Q-J.last<40){requestAnimationFrame(J);return}J.last=Q,f6.title(Q*0.001),requestAnimationFrame(J)};await f6.init(t8,p9,bq),window.addEventListener("resize",()=>{if(f6.resize(),!w7||b6)f6.draw(t8)}),requestAnimationFrame(J),MH=!0,document.body.classList.add("ready"),Z8("load").hidden=!0,Z8("start").hidden=!1}catch(J){console.error(J),Z8("load").textContent="Couldn’t load the scene. This game needs WebGL 2."}}pq();})();
