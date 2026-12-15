(()=>{var kQ="187";var _Q=0,R3=1,zQ=2;var q7=1,CQ=2,r7=3,c2=0,t6=1,e6=2,O7=0,p8=1,A2=2,L3=3,M3=4,PQ=5;var t7=100,IQ=101,AQ=102,wQ=103,TQ=104,SQ=200,jQ=201,vQ=202,yQ=203,hQ=204,fQ=205,xQ=206,bQ=207,gQ=208,pQ=209,lQ=210,mQ=211,dQ=212,uQ=213,cQ=214,nQ=0,sQ=1,iQ=2,V3=3,oQ=4,aQ=5,rQ=6,tQ=7,eQ=0,JW=1,QW=2,$2=0,D3=1,B3=2,k3=3,_3=4,z3=5,C3=6,P3=7;var l8=301,e7=302,J8=303,n1=304,Z2=1000,Q8=1001,s1=1002,i5=1003,i1=1004;var R7=1005;var J5=1006,W8=1007;var o5=1008,I3=1008,P5=1009,WW=1010,$W=1011,m8=1012,A3=1013,n2=1014,w2=1015,b5=1016,w3=1017,T3=1018,L7=1020,ZW=35902,KW=35899,HW=1021,YW=1022,T2=1023,$8=1026,s2=1027,XW=1028,S3=1029,M7=1030,j3=1031;var v3=1033,o1=33776,a1=33777,r1=33778,t1=33779,y3=35840,h3=35841,f3=35842,x3=35843,b3=36196,g3=37492,p3=37496,l3=37488,m3=37489,e1=37490,d3=37491,u3=37808,c3=37809,n3=37810,s3=37811,i3=37812,o3=37813,a3=37814,r3=37815,t3=37816,e3=37817,J4=37818,Q4=37819,W4=37820,$4=37821,Z4=36492,K4=36494,H4=36495,Y4=36283,X4=36284,J9=36285,U4=36286;var E4=2300,Q9=2301;var G4=0,d8=1,Z8=2;var N4=0,UW=1,V7="",I5="srgb",A5="srgb-linear",F4="linear",L6="srgb";var EW=512,GW=513,NW=514,q4=515,FW=516,qW=517,O4=518,R4=519;var L4=35048;var M4="300 es",V4=2000;function yZ(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function hZ(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function i7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function OW(){let J=i7("canvas");return J.style.display="block",J}var yJ={},o7=null;function g8(...J){let Q="THREE."+J.shift();if(o7)o7("log",Q,...J);else console.log(Q,...J)}function RW(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let W=J[1];if(W&&W.isStackTrace)J[0]+=" "+W.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function C0(...J){J=RW(J);let Q="THREE."+J.shift();if(o7)o7("warn",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.warn(W.getError(Q));else console.warn(Q,...J)}}function y0(...J){J=RW(J);let Q="THREE."+J.shift();if(o7)o7("error",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.error(W.getError(Q));else console.error(Q,...J)}}function G7(...J){let Q=J.join(" ");if(Q in yJ)return;yJ[Q]=!0,C0(...J)}function LW(J,Q,W){return new Promise(function($,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,W);break;default:$()}}setTimeout(K,W)})}var MW={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class K2{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let W=this._listeners;if(W[J]===void 0)W[J]=[];if(W[J].indexOf(Q)===-1)W[J].push(Q)}hasEventListener(J,Q){let W=this._listeners;if(W===void 0)return!1;return W[J]!==void 0&&W[J].indexOf(Q)!==-1}removeEventListener(J,Q){let W=this._listeners;if(W===void 0)return;let $=W[J];if($!==void 0){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let W=Q[J.type];if(W!==void 0){J.target=this;let $=W.slice(0);for(let Z=0,K=$.length;Z<K;Z++)$[Z].call(this,J);J.target=null}}}var a6=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hJ=1234567,x8=Math.PI/180,N7=180/Math.PI;function H2(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,W=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(a6[J&255]+a6[J>>8&255]+a6[J>>16&255]+a6[J>>24&255]+"-"+a6[Q&255]+a6[Q>>8&255]+"-"+a6[Q>>16&15|64]+a6[Q>>24&255]+"-"+a6[W&63|128]+a6[W>>8&255]+"-"+a6[W>>16&255]+a6[W>>24&255]+a6[$&255]+a6[$>>8&255]+a6[$>>16&255]+a6[$>>24&255]).toLowerCase()}function s0(J,Q,W){return Math.max(Q,Math.min(W,J))}function D4(J,Q){return(J%Q+Q)%Q}function fZ(J,Q,W,$,Z){return $+(J-Q)*(Z-$)/(W-Q)}function xZ(J,Q,W){if(J!==Q)return(W-J)/(Q-J);else return 0}function b8(J,Q,W){return(1-W)*J+W*Q}function bZ(J,Q,W,$){return b8(J,Q,1-Math.exp(-W*$))}function gZ(J,Q=1){return Q-Math.abs(D4(J,Q*2)-Q)}function pZ(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*(3-2*J)}function lZ(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*J*(J*(J*6-15)+10)}function mZ(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function dZ(J,Q){return J+Math.random()*(Q-J)}function uZ(J){return J*(0.5-Math.random())}function cZ(J){if(J!==void 0)hJ=J;let Q=hJ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function nZ(J){return J*x8}function sZ(J){return J*N7}function iZ(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function oZ(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function B4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function aZ(J,Q,W,$,Z){let{cos:K,sin:H}=Math,Y=K(W/2),X=H(W/2),U=K((Q+$)/2),E=H((Q+$)/2),G=K((Q-$)/2),N=H((Q-$)/2),F=K(($-Q)/2),q=H(($-Q)/2);switch(Z){case"XYX":J.set(Y*E,X*G,X*N,Y*U);break;case"YZY":J.set(X*N,Y*E,X*G,Y*U);break;case"ZXZ":J.set(X*G,X*N,Y*E,Y*U);break;case"XZX":J.set(Y*E,X*q,X*F,Y*U);break;case"YXY":J.set(X*F,Y*E,X*q,Y*U);break;case"ZYZ":J.set(X*q,X*F,Y*E,Y*U);break;default:C0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function W9(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k4(J,Q){if(Q.constructor===Float32Array)return J;let W=W9(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/W,-1)}function _4(J,Q){if(Q.constructor===Float32Array)return J;let W=W9(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*W)}var Y2={DEG2RAD:x8,RAD2DEG:N7,generateUUID:H2,clamp:s0,euclideanModulo:D4,mapLinear:fZ,inverseLerp:xZ,lerp:b8,damp:bZ,pingpong:gZ,smoothstep:pZ,smootherstep:lZ,randInt:mZ,randFloat:dZ,randFloatSpread:uZ,seededRandom:cZ,degToRad:nZ,radToDeg:sZ,isPowerOfTwo:iZ,ceilPowerOfTwo:oZ,floorPowerOfTwo:B4,setQuaternionFromProperEuler:aZ,normalize:_4,denormalize:k4};class v0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,W=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*W+$[6],this.y=$[1]*Q+$[4]*W+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(s0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y;return Q*Q+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*W-K*$+J.x,this.y=Z*$+K*W+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class t0{constructor(J=0,Q=0,W=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=W,this._w=$}static slerpFlat(J,Q,W,$,Z,K,H){let Y=W[$+0],X=W[$+1],U=W[$+2],E=W[$+3],G=Z[K+0],N=Z[K+1],F=Z[K+2],q=Z[K+3];if(E!==q||Y!==G||X!==N||U!==F){let M=Y*G+X*N+U*F+E*q;if(M<0)G=-G,N=-N,F=-F,q=-q,M=-M;let O=1-H;if(M<0.9995){let R=Math.acos(M),D=Math.sin(R);O=Math.sin(O*R)/D,H=Math.sin(H*R)/D,Y=Y*O+G*H,X=X*O+N*H,U=U*O+F*H,E=E*O+q*H}else{Y=Y*O+G*H,X=X*O+N*H,U=U*O+F*H,E=E*O+q*H;let R=1/Math.sqrt(Y*Y+X*X+U*U+E*E);Y*=R,X*=R,U*=R,E*=R}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,W,$,Z,K){let H=W[$],Y=W[$+1],X=W[$+2],U=W[$+3],E=Z[K],G=Z[K+1],N=Z[K+2],F=Z[K+3];return J[Q]=H*F+U*E+Y*N-X*G,J[Q+1]=Y*F+U*G+X*E-H*N,J[Q+2]=X*F+U*N+H*G-Y*E,J[Q+3]=U*F-H*E-Y*G-X*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,W,$){return this._x=J,this._y=Q,this._z=W,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:W,_y:$,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H(W/2),U=H($/2),E=H(Z/2),G=Y(W/2),N=Y($/2),F=Y(Z/2);switch(K){case"XYZ":this._x=G*U*E+X*N*F,this._y=X*N*E-G*U*F,this._z=X*U*F+G*N*E,this._w=X*U*E-G*N*F;break;case"YXZ":this._x=G*U*E+X*N*F,this._y=X*N*E-G*U*F,this._z=X*U*F-G*N*E,this._w=X*U*E+G*N*F;break;case"ZXY":this._x=G*U*E-X*N*F,this._y=X*N*E+G*U*F,this._z=X*U*F+G*N*E,this._w=X*U*E-G*N*F;break;case"ZYX":this._x=G*U*E-X*N*F,this._y=X*N*E+G*U*F,this._z=X*U*F-G*N*E,this._w=X*U*E+G*N*F;break;case"YZX":this._x=G*U*E+X*N*F,this._y=X*N*E+G*U*F,this._z=X*U*F-G*N*E,this._w=X*U*E-G*N*F;break;case"XZY":this._x=G*U*E-X*N*F,this._y=X*N*E-G*U*F,this._z=X*U*F+G*N*E,this._w=X*U*E+G*N*F;break;default:C0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let W=Q/2,$=Math.sin(W);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(W),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,W=Q[0],$=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],E=Q[10],G=W+H+E;if(G>0){let N=0.5/Math.sqrt(G+1);this._w=0.25/N,this._x=(U-Y)*N,this._y=(Z-X)*N,this._z=(K-$)*N}else if(W>H&&W>E){let N=2*Math.sqrt(1+W-H-E);this._w=(U-Y)/N,this._x=0.25*N,this._y=($+K)/N,this._z=(Z+X)/N}else if(H>E){let N=2*Math.sqrt(1+H-W-E);this._w=(Z-X)/N,this._x=($+K)/N,this._y=0.25*N,this._z=(Y+U)/N}else{let N=2*Math.sqrt(1+E-W-H);this._w=(K-$)/N,this._x=(Z+X)/N,this._y=(Y+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let W=J.dot(Q)+1;if(W<0.00000001)if(W=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=W;else this._x=0,this._y=-J.z,this._z=J.y,this._w=W;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=W;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(s0(this.dot(J),-1,1)))}rotateTowards(J,Q){let W=this.angleTo(J);if(W===0)return this;let $=Math.min(1,Q/W);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=W*U+K*H+$*X-Z*Y,this._y=$*U+K*Y+Z*H-W*X,this._z=Z*U+K*X+W*Y-$*H,this._w=K*U-W*H-$*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)W=-W,$=-$,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,W){return this.copy(J).slerp(Q,W)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),W=Math.random(),$=Math.sqrt(1-W),Z=Math.sqrt(W);return this.set($*Math.sin(J),$*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,W=0){this.x=J,this.y=Q,this.z=W}set(J,Q,W){if(W===void 0)W=this.z;return this.x=J,this.y=Q,this.z=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(fJ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(fJ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*W+Z[6]*$,this.y=Z[1]*Q+Z[4]*W+Z[7]*$,this.z=Z[2]*Q+Z[5]*W+Z[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*W+Z[11]*$+Z[15]);return this.x=(Z[0]*Q+Z[4]*W+Z[8]*$+Z[12])*K,this.y=(Z[1]*Q+Z[5]*W+Z[9]*$+Z[13])*K,this.z=(Z[2]*Q+Z[6]*W+Z[10]*$+Z[14])*K,this}applyQuaternion(J){let Q=this.x,W=this.y,$=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*$-H*W),U=2*(H*Q-Z*$),E=2*(Z*W-K*Q);return this.x=Q+Y*X+K*E-H*U,this.y=W+Y*U+H*X-Z*E,this.z=$+Y*E+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*W+Z[8]*$,this.y=Z[1]*Q+Z[5]*W+Z[9]*$,this.z=Z[2]*Q+Z[6]*W+Z[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:W,y:$,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=$*Y-Z*H,this.y=Z*K-W*Y,this.z=W*H-$*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let W=J.dot(this)/Q;return this.copy(J).multiplyScalar(W)}projectOnPlane(J){return u9.copy(this).projectOnVector(J),this.sub(u9)}reflect(J){return this.sub(u9.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(s0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y,$=this.z-J.z;return Q*Q+W*W+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,W){let $=Math.sin(Q)*J;return this.x=$*Math.sin(W),this.y=Math.cos(Q)*J,this.z=$*Math.cos(W),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,W){return this.x=J*Math.sin(Q),this.y=W,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),W=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=W,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,W=Math.sqrt(1-Q*Q);return this.x=W*Math.cos(J),this.y=Q,this.z=W*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var u9=new v,fJ=new t0;class h0{static{this.prototype.isMatrix3=!0}constructor(J,Q,W,$,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X)}set(J,Q,W,$,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=W,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],this}extractBasis(J,Q,W){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),W.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[3],Y=W[6],X=W[1],U=W[4],E=W[7],G=W[2],N=W[5],F=W[8],q=$[0],M=$[3],O=$[6],R=$[1],D=$[4],C=$[7],V=$[2],_=$[5],I=$[8];return Z[0]=K*q+H*R+Y*V,Z[3]=K*M+H*D+Y*_,Z[6]=K*O+H*C+Y*I,Z[1]=X*q+U*R+E*V,Z[4]=X*M+U*D+E*_,Z[7]=X*O+U*C+E*I,Z[2]=G*q+N*R+F*V,Z[5]=G*M+N*D+F*_,Z[8]=G*O+N*C+F*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-W*Z*U+W*H*Y+$*Z*X-$*K*Y}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=U*K-H*X,G=H*Y-U*Z,N=X*Z-K*Y,F=Q*E+W*G+$*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let q=1/F;return J[0]=E*q,J[1]=($*X-U*W)*q,J[2]=(H*W-$*K)*q,J[3]=G*q,J[4]=(U*Q-$*Y)*q,J[5]=($*Z-H*Q)*q,J[6]=N*q,J[7]=(W*Y-X*Q)*q,J[8]=(K*Q-W*Z)*q,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,W,$,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set(W*Y,W*X,-W*(Y*K+X*H)+K+J,-$*X,$*Y,-$*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return G7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(c9.makeScale(J,Q)),this}rotate(J){return G7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(c9.makeRotation(-J)),this}translate(J,Q){return G7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(c9.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,W,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<9;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<9;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var c9=new h0,xJ=new h0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bJ=new h0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function rZ(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=I2(Z.r),Z.g=I2(Z.g),Z.b=I2(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=s7(Z.r),Z.g=s7(Z.g),Z.b=s7(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],W=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:xJ,fromXYZ:bJ,luminanceCoefficients:W,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:xJ,fromXYZ:bJ,luminanceCoefficients:W,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var d0=rZ();function I2(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function s7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var w7;class z4{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let W;if(J instanceof HTMLCanvasElement)W=J;else{if(w7===void 0)w7=i7("canvas");w7.width=J.width,w7.height=J.height;let $=w7.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);W=w7}return W.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=i7("canvas");Q.width=J.width,Q.height=J.height;let W=Q.getContext("2d");W.drawImage(J,0,0,J.width,J.height);let $=W.getImageData(0,0,J.width,J.height),Z=$.data;for(let K=0;K<Z.length;K++)Z[K]=I2(Z[K]/255)*255;return W.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let W=0;W<Q.length;W++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[W]=Math.floor(I2(Q[W]/255)*255);else Q[W]=I2(Q[W]);return{data:Q,width:J.width,height:J.height}}else return C0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var tZ=0;class u8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tZ++}),this.uuid=H2(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let W={uuid:this.uuid,url:""},$=this.data;if($!==null){let Z;if(Array.isArray($)){Z=[];for(let K=0,H=$.length;K<H;K++)if($[K].isDataTexture)Z.push(n9($[K].image));else Z.push(n9($[K]))}else Z=n9($);W.url=Z}if(!Q)J.images[this.uuid]=W;return W}}function n9(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return z4.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return C0("Texture: Unable to serialize Texture."),{}}var eZ=0,s9=new v;class z6 extends K2{constructor(J=z6.DEFAULT_IMAGE,Q=z6.DEFAULT_MAPPING,W=1001,$=1001,Z=1006,K=1008,H=1023,Y=1009,X=z6.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:eZ++}),this.uuid=H2(),this.name="",this.source=new u8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=W,this.wrapT=$,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new v0(0,0),this.repeat=new v0(1,1),this.center=new v0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new h0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(s9).x}get height(){return this.source.getSize(s9).y}get depth(){return this.source.getSize(s9).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let W=J[Q];if(W===void 0){C0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){C0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&W&&($.isVector2&&W.isVector2))$.copy(W);else if($&&W&&($.isVector3&&W.isVector3))$.copy(W);else if($&&W&&($.isMatrix3&&W.isMatrix3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let W={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)W.userData=this.userData;if(!Q)J.textures[this.uuid]=W;return W}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}z6.DEFAULT_IMAGE=null;z6.DEFAULT_MAPPING=300;z6.DEFAULT_ANISOTROPY=1;class G6{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,W=0,$=1){this.x=J,this.y=Q,this.z=W,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,W,$){return this.x=J,this.y=Q,this.z=W,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*W+K[8]*$+K[12]*Z,this.y=K[1]*Q+K[5]*W+K[9]*$+K[13]*Z,this.z=K[2]*Q+K[6]*W+K[10]*$+K[14]*Z,this.w=K[3]*Q+K[7]*W+K[11]*$+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,W,$,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],E=Y[8],G=Y[1],N=Y[5],F=Y[9],q=Y[2],M=Y[6],O=Y[10];if(Math.abs(U-G)<0.01&&Math.abs(E-q)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+G)<0.1&&Math.abs(E+q)<0.1&&Math.abs(F+M)<0.1&&Math.abs(X+N+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let D=(X+1)/2,C=(N+1)/2,V=(O+1)/2,_=(U+G)/4,I=(E+q)/4,L=(F+M)/4;if(D>C&&D>V)if(D<0.01)W=0,$=0.707106781,Z=0.707106781;else W=Math.sqrt(D),$=_/W,Z=I/W;else if(C>V)if(C<0.01)W=0.707106781,$=0,Z=0.707106781;else $=Math.sqrt(C),W=_/$,Z=L/$;else if(V<0.01)W=0.707106781,$=0.707106781,Z=0;else Z=Math.sqrt(V),W=I/Z,$=L/Z;return this.set(W,$,Z,Q),this}let R=Math.sqrt((M-F)*(M-F)+(E-q)*(E-q)+(G-U)*(G-U));if(Math.abs(R)<0.001)R=1;return this.x=(M-F)/R,this.y=(E-q)/R,this.z=(G-U)/R,this.w=Math.acos((X+N+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this.w=s0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this.w=s0(this.w,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this.w=J.w+(Q.w-J.w)*W,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class C4 extends K2{constructor(J=1,Q=1,W={}){super();W=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},W),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=W.depth,this.scissor=new G6(0,0,J,Q),this.scissorTest=!1,this.viewport=new G6(0,0,J,Q),this.textures=[];let $=W.count;for(let Z=0;Z<$;Z++)this.textures[Z]=new z6({width:J,height:Q,depth:W.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions(W),this.depthBuffer=W.depthBuffer,this.stencilBuffer=W.stencilBuffer,this.resolveColorBuffer=W.resolveColorBuffer,this.resolveDepthBuffer=W.resolveDepthBuffer,this.resolveStencilBuffer=W.resolveStencilBuffer,this.storeMultisampledColorBuffer=W.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=W.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=W.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=W.depthTexture,this.samples=W.samples,this.multiview=W.multiview,this.useArrayDepthTexture=W.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let W=0;W<this.textures.length;W++)this.textures[W].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,W=1){if(this.width!==J||this.height!==Q||this.depth!==W){this.width=J,this.height=Q,this.depth=W;for(let $=0,Z=this.textures.length;$<Z;$++)if(this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=W,this.textures[$].isData3DTexture!==!0)this.textures[$].isArrayTexture=this.textures[$].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,W=J.textures.length;Q<W;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new u8($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O5 extends C4{constructor(J=1,Q=1,W={}){super(J,Q,W);this.isWebGLRenderTarget=!0}}class $9 extends z6{constructor(J=null,Q=1,W=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class P4 extends z6{constructor(J=null,Q=1,W=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class T0{static{this.prototype.isMatrix4=!0}constructor(J,Q,W,$,Z,K,H,Y,X,U,E,G,N,F,q,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X,U,E,G,N,F,q,M)}set(J,Q,W,$,Z,K,H,Y,X,U,E,G,N,F,q,M){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=W,O[12]=$,O[1]=Z,O[5]=K,O[9]=H,O[13]=Y,O[2]=X,O[6]=U,O[10]=E,O[14]=G,O[3]=N,O[7]=F,O[11]=q,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new T0().fromArray(this.elements)}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],Q[9]=W[9],Q[10]=W[10],Q[11]=W[11],Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],Q[15]=W[15],this}copyPosition(J){let Q=this.elements,W=J.elements;return Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,W){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),W.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),W.setFromMatrixColumn(this,2),this}makeBasis(J,Q,W){return this.set(J.x,Q.x,W.x,0,J.y,Q.y,W.y,0,J.z,Q.z,W.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,W=J.elements,$=1/T7.setFromMatrixColumn(J,0).length(),Z=1/T7.setFromMatrixColumn(J,1).length(),K=1/T7.setFromMatrixColumn(J,2).length();return Q[0]=W[0]*$,Q[1]=W[1]*$,Q[2]=W[2]*$,Q[3]=0,Q[4]=W[4]*Z,Q[5]=W[5]*Z,Q[6]=W[6]*Z,Q[7]=0,Q[8]=W[8]*K,Q[9]=W[9]*K,Q[10]=W[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z,K=Math.cos(W),H=Math.sin(W),Y=Math.cos($),X=Math.sin($),U=Math.cos(Z),E=Math.sin(Z);if(J.order==="XYZ"){let G=K*U,N=K*E,F=H*U,q=H*E;Q[0]=Y*U,Q[4]=-Y*E,Q[8]=X,Q[1]=N+F*X,Q[5]=G-q*X,Q[9]=-H*Y,Q[2]=q-G*X,Q[6]=F+N*X,Q[10]=K*Y}else if(J.order==="YXZ"){let G=Y*U,N=Y*E,F=X*U,q=X*E;Q[0]=G+q*H,Q[4]=F*H-N,Q[8]=K*X,Q[1]=K*E,Q[5]=K*U,Q[9]=-H,Q[2]=N*H-F,Q[6]=q+G*H,Q[10]=K*Y}else if(J.order==="ZXY"){let G=Y*U,N=Y*E,F=X*U,q=X*E;Q[0]=G-q*H,Q[4]=-K*E,Q[8]=F+N*H,Q[1]=N+F*H,Q[5]=K*U,Q[9]=q-G*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let G=K*U,N=K*E,F=H*U,q=H*E;Q[0]=Y*U,Q[4]=F*X-N,Q[8]=G*X+q,Q[1]=Y*E,Q[5]=q*X+G,Q[9]=N*X-F,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let G=K*Y,N=K*X,F=H*Y,q=H*X;Q[0]=Y*U,Q[4]=q-G*E,Q[8]=F*E+N,Q[1]=E,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=N*E+F,Q[10]=G-q*E}else if(J.order==="XZY"){let G=K*Y,N=K*X,F=H*Y,q=H*X;Q[0]=Y*U,Q[4]=-E,Q[8]=X*U,Q[1]=G*E+q,Q[5]=K*U,Q[9]=N*E-F,Q[2]=F*E-N,Q[6]=H*U,Q[10]=q*E+G}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(JK,J,QK)}lookAt(J,Q,W){let $=this.elements;if(_5.subVectors(J,Q),_5.lengthSq()===0)_5.z=1;if(_5.normalize(),x2.crossVectors(W,_5),x2.lengthSq()===0){if(Math.abs(W.z)===1)_5.x+=0.0001;else _5.z+=0.0001;_5.normalize(),x2.crossVectors(W,_5)}return x2.normalize(),R1.crossVectors(_5,x2),$[0]=x2.x,$[4]=R1.x,$[8]=_5.x,$[1]=x2.y,$[5]=R1.y,$[9]=_5.y,$[2]=x2.z,$[6]=R1.z,$[10]=_5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[4],Y=W[8],X=W[12],U=W[1],E=W[5],G=W[9],N=W[13],F=W[2],q=W[6],M=W[10],O=W[14],R=W[3],D=W[7],C=W[11],V=W[15],_=$[0],I=$[4],L=$[8],z=$[12],T=$[1],p=$[5],j=$[9],g=$[13],o=$[2],A=$[6],c=$[10],a=$[14],b=$[3],K0=$[7],u=$[11],t=$[15];return Z[0]=K*_+H*T+Y*o+X*b,Z[4]=K*I+H*p+Y*A+X*K0,Z[8]=K*L+H*j+Y*c+X*u,Z[12]=K*z+H*g+Y*a+X*t,Z[1]=U*_+E*T+G*o+N*b,Z[5]=U*I+E*p+G*A+N*K0,Z[9]=U*L+E*j+G*c+N*u,Z[13]=U*z+E*g+G*a+N*t,Z[2]=F*_+q*T+M*o+O*b,Z[6]=F*I+q*p+M*A+O*K0,Z[10]=F*L+q*j+M*c+O*u,Z[14]=F*z+q*g+M*a+O*t,Z[3]=R*_+D*T+C*o+V*b,Z[7]=R*I+D*p+C*A+V*K0,Z[11]=R*L+D*j+C*c+V*u,Z[15]=R*z+D*g+C*a+V*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],E=J[6],G=J[10],N=J[14],F=J[3],q=J[7],M=J[11],O=J[15],R=Y*N-X*G,D=H*N-X*E,C=H*G-Y*E,V=K*N-X*U,_=K*G-Y*U,I=K*E-H*U;return Q*(q*R-M*D+O*C)-W*(F*R-M*V+O*_)+$*(F*D-q*V+O*I)-Z*(F*C-q*_+M*I)}determinantAffine(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-W*(Z*U-H*Y)+$*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,W){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=W;return this}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=J[9],G=J[10],N=J[11],F=J[12],q=J[13],M=J[14],O=J[15],R=Q*H-W*K,D=Q*Y-$*K,C=Q*X-Z*K,V=W*Y-$*H,_=W*X-Z*H,I=$*X-Z*Y,L=U*q-E*F,z=U*M-G*F,T=U*O-N*F,p=E*M-G*q,j=E*O-N*q,g=G*O-N*M,o=R*g-D*j+C*p+V*T-_*z+I*L;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/o;return J[0]=(H*g-Y*j+X*p)*A,J[1]=($*j-W*g-Z*p)*A,J[2]=(q*I-M*_+O*V)*A,J[3]=(G*_-E*I-N*V)*A,J[4]=(Y*T-K*g-X*z)*A,J[5]=(Q*g-$*T+Z*z)*A,J[6]=(M*C-F*I-O*D)*A,J[7]=(U*I-G*C+N*D)*A,J[8]=(K*j-H*T+X*L)*A,J[9]=(W*T-Q*j-Z*L)*A,J[10]=(F*_-q*C+O*R)*A,J[11]=(E*C-U*_-N*R)*A,J[12]=(H*z-K*p-Y*L)*A,J[13]=(Q*p-W*z+$*L)*A,J[14]=(q*D-F*V-M*R)*A,J[15]=(U*V-E*D+G*R)*A,this}scale(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z;return Q[0]*=W,Q[4]*=$,Q[8]*=Z,Q[1]*=W,Q[5]*=$,Q[9]*=Z,Q[2]*=W,Q[6]*=$,Q[10]*=Z,Q[3]*=W,Q[7]*=$,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],W=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,W,$))}makeTranslation(J,Q,W){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,W,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(1,0,0,0,0,Q,-W,0,0,W,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,0,W,0,0,1,0,0,-W,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,0,W,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=1-W,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+W,X*H-$*Y,X*Y+$*H,0,X*H+$*Y,U*H+W,U*Y-$*K,0,X*Y-$*H,U*Y+$*K,Z*Y*Y+W,0,0,0,0,1),this}makeScale(J,Q,W){return this.set(J,0,0,0,0,Q,0,0,0,0,W,0,0,0,0,1),this}makeShear(J,Q,W,$,Z,K){return this.set(1,W,Z,0,J,1,K,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,W){let $=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,E=H+H,G=Z*X,N=Z*U,F=Z*E,q=K*U,M=K*E,O=H*E,R=Y*X,D=Y*U,C=Y*E,V=W.x,_=W.y,I=W.z;return $[0]=(1-(q+O))*V,$[1]=(N+C)*V,$[2]=(F-D)*V,$[3]=0,$[4]=(N-C)*_,$[5]=(1-(G+O))*_,$[6]=(M+R)*_,$[7]=0,$[8]=(F+D)*I,$[9]=(M-R)*I,$[10]=(1-(G+q))*I,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,W){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let Z=this.determinantAffine();if(Z===0)return W.set(1,1,1),Q.identity(),this;let K=T7.set($[0],$[1],$[2]).length(),H=T7.set($[4],$[5],$[6]).length(),Y=T7.set($[8],$[9],$[10]).length();if(Z<0)K=-K;c5.copy(this);let X=1/K,U=1/H,E=1/Y;return c5.elements[0]*=X,c5.elements[1]*=X,c5.elements[2]*=X,c5.elements[4]*=U,c5.elements[5]*=U,c5.elements[6]*=U,c5.elements[8]*=E,c5.elements[9]*=E,c5.elements[10]*=E,Q.setFromRotationMatrix(c5),W.x=K,W.y=H,W.z=Y,this}makePerspective(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),E=2*Z/(W-$),G=(Q+J)/(Q-J),N=(W+$)/(W-$),F,q;if(Y)F=Z/(K-Z),q=K*Z/(K-Z);else if(H===2000)F=-(K+Z)/(K-Z),q=-2*K*Z/(K-Z);else if(H===2001)F=-K/(K-Z),q=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=G,X[12]=0,X[1]=0,X[5]=E,X[9]=N,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),E=2/(W-$),G=-(Q+J)/(Q-J),N=-(W+$)/(W-$),F,q;if(Y)F=1/(K-Z),q=K/(K-Z);else if(H===2000)F=-2/(K-Z),q=-(K+Z)/(K-Z);else if(H===2001)F=-1/(K-Z),q=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=G,X[1]=0,X[5]=E,X[9]=0,X[13]=N,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<16;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<16;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J[Q+9]=W[9],J[Q+10]=W[10],J[Q+11]=W[11],J[Q+12]=W[12],J[Q+13]=W[13],J[Q+14]=W[14],J[Q+15]=W[15],J}}var T7=new v,c5=new T0,JK=new v(0,0,0),QK=new v(1,1,1),x2=new v,R1=new v,_5=new v,gJ=new T0,pJ=new t0;class x5{constructor(J=0,Q=0,W=0,$=x5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=W,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,W,$=this._order){return this._x=J,this._y=Q,this._z=W,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,W=!0){let $=J.elements,Z=$[0],K=$[4],H=$[8],Y=$[1],X=$[5],U=$[9],E=$[2],G=$[6],N=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(s0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(G,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-E,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(s0(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-E,N),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-s0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(G,N),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(s0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-E,Z);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-s0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(G,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,N),this._y=0;break;default:C0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,W===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,W){return gJ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(gJ,Q,W)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return pJ.setFromEuler(this),this.setFromQuaternion(pJ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}x5.DEFAULT_ORDER="XYZ";class Z9{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var WK=0,lJ=new v,S7=new t0,B2=new T0,L1=new v,C8=new v,$K=new v,ZK=new t0,mJ=new v(1,0,0),dJ=new v(0,1,0),uJ=new v(0,0,1),cJ={type:"added"},KK={type:"removed"},j7={type:"childadded",child:null},i9={type:"childremoved",child:null};class R6 extends K2{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:WK++}),this.uuid=H2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=R6.DEFAULT_UP.clone();let J=new v,Q=new x5,W=new t0,$=new v(1,1,1);function Z(){W.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(W,void 0,!1)}Q._onChange(Z),W._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:W},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new T0},normalMatrix:{value:new h0}}),this.matrix=new T0,this.matrixWorld=new T0,this.matrixAutoUpdate=R6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=R6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Z9,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return S7.setFromAxisAngle(J,Q),this.quaternion.multiply(S7),this}rotateOnWorldAxis(J,Q){return S7.setFromAxisAngle(J,Q),this.quaternion.premultiply(S7),this}rotateX(J){return this.rotateOnAxis(mJ,J)}rotateY(J){return this.rotateOnAxis(dJ,J)}rotateZ(J){return this.rotateOnAxis(uJ,J)}translateOnAxis(J,Q){return lJ.copy(J).applyQuaternion(this.quaternion),this.position.add(lJ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(mJ,J)}translateY(J){return this.translateOnAxis(dJ,J)}translateZ(J){return this.translateOnAxis(uJ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(B2.copy(this.matrixWorld).invert())}lookAt(J,Q,W){if(J.isVector3)L1.copy(J);else L1.set(J,Q,W);let $=this.parent;if(this.updateWorldMatrix(!0,!1),C8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)B2.lookAt(C8,L1,this.up);else B2.lookAt(L1,C8,this.up);if(this.quaternion.setFromRotationMatrix(B2),$)B2.extractRotation($.matrixWorld),S7.setFromRotationMatrix(B2),this.quaternion.premultiply(S7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return y0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(cJ),j7.child=J,this.dispatchEvent(j7),j7.child=null;else y0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let W=0;W<arguments.length;W++)this.remove(arguments[W]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(KK),i9.child=J,this.dispatchEvent(i9),i9.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),B2.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),B2.multiply(J.parent.matrixWorld);return J.applyMatrix4(B2),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(cJ),j7.child=J,this.dispatchEvent(j7),j7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let W=0,$=this.children.length;W<$;W++){let K=this.children[W].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,W=[]){if(this[J]===Q)W.push(this);let $=this.children;for(let Z=0,K=$.length;Z<K;Z++)$[Z].getObjectsByProperty(J,Q,W);return W}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(C8,J,$K),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(C8,ZK,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:W,z:$}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*W-Z[8]*$,Z[13]+=W-Z[1]*Q-Z[5]*W-Z[9]*$,Z[14]+=$-Z[2]*Q-Z[6]*W-Z[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].updateMatrixWorld(J)}updateWorldMatrix(J,Q,W=!1){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||W){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,W=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,W)}}toJSON(J){let Q=J===void 0||typeof J==="string",W={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},W.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((H)=>({...H})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let E=Y[X];Z(J.shapes,E)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));$.material=H}else $.material=Z(J.materials,this.material);if(this.children.length>0){$.children=[];for(let H=0;H<this.children.length;H++)$.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];$.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),E=K(J.shapes),G=K(J.skeletons),N=K(J.animations),F=K(J.nodes);if(H.length>0)W.geometries=H;if(Y.length>0)W.materials=Y;if(X.length>0)W.textures=X;if(U.length>0)W.images=U;if(E.length>0)W.shapes=E;if(G.length>0)W.skeletons=G;if(N.length>0)W.animations=N;if(F.length>0)W.nodes=F}return W.object=$,W;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let W=0;W<J.children.length;W++){let $=J.children[W];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}R6.DEFAULT_UP=new v(0,1,0);R6.DEFAULT_MATRIX_AUTO_UPDATE=!0;R6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class K5 extends R6{constructor(){super();this.isGroup=!0,this.type="Group"}}var HK={type:"move"};class c8{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new K5,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new K5,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new K5,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let W of J.hand.values())this._getHandJoint(Q,W)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,W){let $=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let q of J.hand.values()){let M=Q.getJointPose(q,W),O=this._getHandJoint(X,q);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let U=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],G=U.position.distanceTo(E.position),N=0.02,F=0.005;if(X.inputState.pinching&&G>N+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&G<=N-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,W),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if($=Q.getPose(J.targetRaySpace,W),$===null&&Z!==null)$=Z;if($!==null){if(H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,$.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy($.linearVelocity);else H.hasLinearVelocity=!1;if($.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy($.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(HK)}}}if(H!==null)H.visible=$!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let W=new K5;W.matrixAutoUpdate=!1,W.visible=!1,J.joints[Q.jointName]=W,J.add(W)}return J.joints[Q.jointName]}}var VW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},b2={h:0,s:0,l:0},M1={h:0,s:0,l:0};function o9(J,Q,W){if(W<0)W+=1;if(W>1)W-=1;if(W<0.16666666666666666)return J+(Q-J)*6*W;if(W<0.5)return Q;if(W<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-W);return J}class I0{constructor(J,Q,W){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,W)}set(J,Q,W){if(Q===void 0&&W===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,W);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,d0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,W,$=d0.workingColorSpace){return this.r=J,this.g=Q,this.b=W,d0.colorSpaceToWorking(this,$),this}setHSL(J,Q,W,$=d0.workingColorSpace){if(J=D4(J,1),Q=s0(Q,0,1),W=s0(W,0,1),Q===0)this.r=this.g=this.b=W;else{let Z=W<=0.5?W*(1+Q):W+Q-W*Q,K=2*W-Z;this.r=o9(K,Z,J+0.3333333333333333),this.g=o9(K,Z,J),this.b=o9(K,Z,J-0.3333333333333333)}return d0.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function W(Z){if(Z===void 0)return;if(parseFloat(Z)<1)C0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=$[1],H=$[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:C0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=$[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else C0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let W=VW[J.toLowerCase()];if(W!==void 0)this.setHex(W,Q);else C0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=I2(J.r),this.g=I2(J.g),this.b=I2(J.b),this}copyLinearToSRGB(J){return this.r=s7(J.r),this.g=s7(J.g),this.b=s7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return d0.workingToColorSpace(r6.copy(this),J),Math.round(s0(r6.r*255,0,255))*65536+Math.round(s0(r6.g*255,0,255))*256+Math.round(s0(r6.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=d0.workingColorSpace){d0.workingToColorSpace(r6.copy(this),Q);let{r:W,g:$,b:Z}=r6,K=Math.max(W,$,Z),H=Math.min(W,$,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let E=K-H;switch(X=U<=0.5?E/(K+H):E/(2-K-H),K){case W:Y=($-Z)/E+($<Z?6:0);break;case $:Y=(Z-W)/E+2;break;case Z:Y=(W-$)/E+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=d0.workingColorSpace){return d0.workingToColorSpace(r6.copy(this),Q),J.r=r6.r,J.g=r6.g,J.b=r6.b,J}getStyle(J="srgb"){d0.workingToColorSpace(r6.copy(this),J);let{r:Q,g:W,b:$}=r6;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${W.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(W*255)},${Math.round($*255)})`}offsetHSL(J,Q,W){return this.getHSL(b2),this.setHSL(b2.h+J,b2.s+Q,b2.l+W)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,W){return this.r=J.r+(Q.r-J.r)*W,this.g=J.g+(Q.g-J.g)*W,this.b=J.b+(Q.b-J.b)*W,this}lerpHSL(J,Q){this.getHSL(b2),J.getHSL(M1);let W=b8(b2.h,M1.h,Q),$=b8(b2.s,M1.s,Q),Z=b8(b2.l,M1.l,Q);return this.setHSL(W,$,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,W=this.g,$=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*W+Z[6]*$,this.g=Z[1]*Q+Z[4]*W+Z[7]*$,this.b=Z[2]*Q+Z[5]*W+Z[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var r6=new I0;I0.NAMES=VW;class n8{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new I0(J),this.density=Q}clone(){return new n8(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class K8 extends R6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new x5,this.environmentIntensity=1,this.environmentRotation=new x5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var n5=new v,k2=new v,a9=new v,_2=new v,v7=new v,y7=new v,nJ=new v,r9=new v,t9=new v,e9=new v,J3=new G6,Q3=new G6,W3=new G6;class C5{constructor(J=new v,Q=new v,W=new v){this.a=J,this.b=Q,this.c=W}static getNormal(J,Q,W,$){$.subVectors(W,Q),n5.subVectors(J,Q),$.cross(n5);let Z=$.lengthSq();if(Z>0)return $.multiplyScalar(1/Math.sqrt(Z));return $.set(0,0,0)}static getBarycoord(J,Q,W,$,Z){n5.subVectors($,Q),k2.subVectors(W,Q),a9.subVectors(J,Q);let K=n5.dot(n5),H=n5.dot(k2),Y=n5.dot(a9),X=k2.dot(k2),U=k2.dot(a9),E=K*X-H*H;if(E===0)return Z.set(0,0,0),null;let G=1/E,N=(X*Y-H*U)*G,F=(K*U-H*Y)*G;return Z.set(1-N-F,F,N)}static containsPoint(J,Q,W,$){if(this.getBarycoord(J,Q,W,$,_2)===null)return!1;return _2.x>=0&&_2.y>=0&&_2.x+_2.y<=1}static getInterpolation(J,Q,W,$,Z,K,H,Y){if(this.getBarycoord(J,Q,W,$,_2)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,_2.x),Y.addScaledVector(K,_2.y),Y.addScaledVector(H,_2.z),Y}static getInterpolatedAttribute(J,Q,W,$,Z,K){return J3.setScalar(0),Q3.setScalar(0),W3.setScalar(0),J3.fromBufferAttribute(J,Q),Q3.fromBufferAttribute(J,W),W3.fromBufferAttribute(J,$),K.setScalar(0),K.addScaledVector(J3,Z.x),K.addScaledVector(Q3,Z.y),K.addScaledVector(W3,Z.z),K}static isFrontFacing(J,Q,W,$){return n5.subVectors(W,Q),k2.subVectors(J,Q),n5.cross(k2).dot($)<0}set(J,Q,W){return this.a.copy(J),this.b.copy(Q),this.c.copy(W),this}setFromPointsAndIndices(J,Q,W,$){return this.a.copy(J[Q]),this.b.copy(J[W]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,W,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,W),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return n5.subVectors(this.c,this.b),k2.subVectors(this.a,this.b),n5.cross(k2).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return C5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return C5.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,W,$,Z){return C5.getInterpolation(J,this.a,this.b,this.c,Q,W,$,Z)}containsPoint(J){return C5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return C5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let W=this.a,$=this.b,Z=this.c,K,H;v7.subVectors($,W),y7.subVectors(Z,W),r9.subVectors(J,W);let Y=v7.dot(r9),X=y7.dot(r9);if(Y<=0&&X<=0)return Q.copy(W);t9.subVectors(J,$);let U=v7.dot(t9),E=y7.dot(t9);if(U>=0&&E<=U)return Q.copy($);let G=Y*E-U*X;if(G<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy(W).addScaledVector(v7,K);e9.subVectors(J,Z);let N=v7.dot(e9),F=y7.dot(e9);if(F>=0&&N<=F)return Q.copy(Z);let q=N*X-Y*F;if(q<=0&&X>=0&&F<=0)return H=X/(X-F),Q.copy(W).addScaledVector(y7,H);let M=U*F-N*E;if(M<=0&&E-U>=0&&N-F>=0)return nJ.subVectors(Z,$),H=(E-U)/(E-U+(N-F)),Q.copy($).addScaledVector(nJ,H);let O=1/(M+q+G);return K=q*O,H=G*O,Q.copy(W).addScaledVector(v7,K).addScaledVector(y7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class R5{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q+=3)this.expandByPoint(s5.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,W=J.count;Q<W;Q++)this.expandByPoint(s5.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let W=s5.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(W),this.max.copy(J).add(W),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let W=J.geometry;if(W!==void 0){let Z=W.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,s5);else s5.fromBufferAttribute(Z,K);s5.applyMatrix4(J.matrixWorld),this.expandByPoint(s5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V1.copy(J.boundingBox)}else{if(W.boundingBox===null)W.computeBoundingBox();V1.copy(W.boundingBox)}V1.applyMatrix4(J.matrixWorld),this.union(V1)}}let $=J.children;for(let Z=0,K=$.length;Z<K;Z++)this.expandByObject($[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,s5),s5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,W;if(J.normal.x>0)Q=J.normal.x*this.min.x,W=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,W=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,W+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,W+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,W+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,W+=J.normal.z*this.min.z;return Q<=-J.constant&&W>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(P8),D1.subVectors(this.max,P8),h7.subVectors(J.a,P8),f7.subVectors(J.b,P8),x7.subVectors(J.c,P8),g2.subVectors(f7,h7),p2.subVectors(x7,f7),Y7.subVectors(h7,x7);let Q=[0,-g2.z,g2.y,0,-p2.z,p2.y,0,-Y7.z,Y7.y,g2.z,0,-g2.x,p2.z,0,-p2.x,Y7.z,0,-Y7.x,-g2.y,g2.x,0,-p2.y,p2.x,0,-Y7.y,Y7.x,0];if(!$3(Q,h7,f7,x7,D1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!$3(Q,h7,f7,x7,D1))return!1;return B1.crossVectors(g2,p2),Q=[B1.x,B1.y,B1.z],$3(Q,h7,f7,x7,D1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,s5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(s5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return z2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),z2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),z2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),z2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),z2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),z2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),z2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),z2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(z2),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var z2=[new v,new v,new v,new v,new v,new v,new v,new v],s5=new v,V1=new R5,h7=new v,f7=new v,x7=new v,g2=new v,p2=new v,Y7=new v,P8=new v,D1=new v,B1=new v,X7=new v;function $3(J,Q,W,$,Z){for(let K=0,H=J.length-3;K<=H;K+=3){X7.fromArray(J,K);let Y=Z.x*Math.abs(X7.x)+Z.y*Math.abs(X7.y)+Z.z*Math.abs(X7.z),X=Q.dot(X7),U=W.dot(X7),E=$.dot(X7);if(Math.max(-Math.max(X,U,E),Math.min(X,U,E))>Y)return!1}return!0}var j6=new v,k1=new v0,YK=0;class u6 extends K2{constructor(J,Q,W=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:YK++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=W,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?W9(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,W){J*=this.itemSize,W*=Q.itemSize;for(let $=0,Z=this.itemSize;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,W=this.count;Q<W;Q++)k1.fromBufferAttribute(this,Q),k1.applyMatrix3(J),this.setXY(Q,k1.x,k1.y);else if(this.itemSize===3)for(let Q=0,W=this.count;Q<W;Q++)j6.fromBufferAttribute(this,Q),j6.applyMatrix3(J),this.setXYZ(Q,j6.x,j6.y,j6.z);return this}applyMatrix4(J){for(let Q=0,W=this.count;Q<W;Q++)j6.fromBufferAttribute(this,Q),j6.applyMatrix4(J),this.setXYZ(Q,j6.x,j6.y,j6.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)j6.fromBufferAttribute(this,Q),j6.applyNormalMatrix(J),this.setXYZ(Q,j6.x,j6.y,j6.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)j6.fromBufferAttribute(this,Q),j6.transformDirection(J),this.setXYZ(Q,j6.x,j6.y,j6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let W=this.array[J*this.itemSize+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.array[J*this.itemSize+Q]=W,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):k4(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):_4(J,this.array)}}class K9 extends u6{constructor(J,Q,W){super(new Uint16Array(J),Q,W)}}class H9 extends u6{constructor(J,Q,W){super(new Uint32Array(J),Q,W)}}class B6 extends u6{constructor(J,Q,W){super(new Float32Array(J),Q,W)}}var XK=new R5,I8=new v,Z3=new v;class w5{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let W=this.center;if(Q!==void 0)W.copy(Q);else XK.setFromPoints(J).getCenter(W);let $=0;for(let Z=0,K=J.length;Z<K;Z++)$=Math.max($,W.distanceToSquared(J[Z]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let W=this.center.distanceToSquared(J);if(Q.copy(J),W>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;I8.subVectors(J,this.center);let Q=I8.lengthSq();if(Q>this.radius*this.radius){let W=Math.sqrt(Q),$=(W-this.radius)*0.5;this.center.addScaledVector(I8,$/W),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else Z3.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(I8.copy(J.center).add(Z3)),this.expandByPoint(I8.copy(J.center).sub(Z3));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var UK=0,f5=new T0,K3=new R6,b7=new v,z5=new R5,A8=new R5,g6=new v;class C6 extends K2{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:UK++}),this.uuid=H2(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((yZ(J))?H9:K9)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,W=0){this.groups.push({start:J,count:Q,materialIndex:W})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let W=this.attributes.normal;if(W!==void 0){let Z=new h0().getNormalMatrix(J);W.applyNormalMatrix(Z),W.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return f5.makeRotationFromQuaternion(J),this.applyMatrix4(f5),this}rotateX(J){return f5.makeRotationX(J),this.applyMatrix4(f5),this}rotateY(J){return f5.makeRotationY(J),this.applyMatrix4(f5),this}rotateZ(J){return f5.makeRotationZ(J),this.applyMatrix4(f5),this}translate(J,Q,W){return f5.makeTranslation(J,Q,W),this.applyMatrix4(f5),this}scale(J,Q,W){return f5.makeScale(J,Q,W),this.applyMatrix4(f5),this}lookAt(J){return K3.lookAt(J),K3.updateMatrix(),this.applyMatrix4(K3.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(b7).negate(),this.translate(b7.x,b7.y,b7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let W=[];for(let $=0,Z=J.length;$<Z;$++){let K=J[$];W.push(K.x,K.y,K.z||0)}this.setAttribute("position",new B6(W,3))}else{let W=Math.min(J.length,Q.count);for(let $=0;$<W;$++){let Z=J[$];Q.setXYZ($,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)C0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new R5;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(z5.setFromBufferAttribute(Z),this.morphTargetsRelative)g6.addVectors(this.boundingBox.min,z5.min),this.boundingBox.expandByPoint(g6),g6.addVectors(this.boundingBox.max,z5.max),this.boundingBox.expandByPoint(g6);else this.boundingBox.expandByPoint(z5.min),this.boundingBox.expandByPoint(z5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))y0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w5;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let W=this.boundingSphere.center;if(z5.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(A8.setFromBufferAttribute(H),this.morphTargetsRelative)g6.addVectors(z5.min,A8.min),z5.expandByPoint(g6),g6.addVectors(z5.max,A8.max),z5.expandByPoint(g6);else z5.expandByPoint(A8.min),z5.expandByPoint(A8.max)}z5.getCenter(W);let $=0;for(let Z=0,K=J.count;Z<K;Z++)g6.fromBufferAttribute(J,Z),$=Math.max($,W.distanceToSquared(g6));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(g6.fromBufferAttribute(H,X),Y)b7.fromBufferAttribute(J,X),g6.add(b7);$=Math.max($,W.distanceToSquared(g6))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))y0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){y0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:W,normal:$,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==W.count)K=new u6(new Float32Array(4*W.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array(W.count);for(let z=0;z<W.count;z++)H[z]=new v,Y[z]=new v;let U=new v,E=new v,G=new v,N=new v0,F=new v0,q=new v0,M=new v,O=new v;function R(z,T,p){X[z]=X[T]=X[p]=1,U.fromBufferAttribute(W,z),E.fromBufferAttribute(W,T),G.fromBufferAttribute(W,p),N.fromBufferAttribute(Z,z),F.fromBufferAttribute(Z,T),q.fromBufferAttribute(Z,p),E.sub(U),G.sub(U),F.sub(N),q.sub(N);let j=1/(F.x*q.y-q.x*F.y);if(!isFinite(j))return;M.copy(E).multiplyScalar(q.y).addScaledVector(G,-F.y).multiplyScalar(j),O.copy(G).multiplyScalar(F.x).addScaledVector(E,-q.x).multiplyScalar(j),H[z].add(M),H[T].add(M),H[p].add(M),Y[z].add(O),Y[T].add(O),Y[p].add(O)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let z=0,T=D.length;z<T;++z){let p=D[z],j=p.start,g=p.count;for(let o=j,A=j+g;o<A;o+=3)R(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let C=new v,V=new v,_=new v,I=new v;function L(z){_.fromBufferAttribute($,z),I.copy(_);let T=H[z];C.copy(T),C.sub(_.multiplyScalar(_.dot(T))).normalize(),V.crossVectors(I,T);let j=V.dot(Y[z])<0?-1:1;K.setXYZW(z,C.x,C.y,C.z,j)}for(let z=0,T=W.count;z<T;++z)if(X[z])L(z);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let W=this.getAttribute("normal");if(W===void 0||W.count!==Q.count)W=new u6(new Float32Array(Q.count*3),3),this.setAttribute("normal",W);else for(let G=0,N=W.count;G<N;G++)W.setXYZ(G,0,0,0);let $=new v,Z=new v,K=new v,H=new v,Y=new v,X=new v,U=new v,E=new v;if(J)for(let G=0,N=J.count;G<N;G+=3){let F=J.getX(G+0),q=J.getX(G+1),M=J.getX(G+2);$.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),E.subVectors($,Z),U.cross(E),H.fromBufferAttribute(W,F),Y.fromBufferAttribute(W,q),X.fromBufferAttribute(W,M),H.add(U),Y.add(U),X.add(U),W.setXYZ(F,H.x,H.y,H.z),W.setXYZ(q,Y.x,Y.y,Y.z),W.setXYZ(M,X.x,X.y,X.z)}else for(let G=0,N=Q.count;G<N;G+=3)$.fromBufferAttribute(Q,G+0),Z.fromBufferAttribute(Q,G+1),K.fromBufferAttribute(Q,G+2),U.subVectors(K,Z),E.subVectors($,Z),U.cross(E),W.setXYZ(G+0,U.x,U.y,U.z),W.setXYZ(G+1,U.x,U.y,U.z),W.setXYZ(G+2,U.x,U.y,U.z);this.normalizeNormals(),W.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,W=J.count;Q<W;Q++)g6.fromBufferAttribute(J,Q),g6.normalize(),J.setXYZ(Q,g6.x,g6.y,g6.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:E}=H,G=new X.constructor(Y.length*U),N=0,F=0;for(let q=0,M=Y.length;q<M;q++){if(H.isInterleavedBufferAttribute)N=Y[q]*H.data.stride+H.offset;else N=Y[q]*U;for(let O=0;O<U;O++)G[F++]=X[N++]}return new u6(G,U,E)}if(this.index===null)return C0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new C6,W=this.index.array,$=this.attributes;for(let H in $){let Y=$[H],X=J(Y,W);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,E=X.length;U<E;U++){let G=X[U],N=J(G,W);Y.push(N)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let W=this.attributes;for(let Y in W){let X=W[Y];J.data.attributes[Y]=X.toJSON(J.data)}let $={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let E=0,G=X.length;E<G;E++){let N=X[E];U.push(N.toJSON(J.data))}if(U.length>0)$[Y]=U,Z=!0}if(Z)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let W=J.index;if(W!==null)this.setIndex(W.clone());let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],E=Z[X];for(let G=0,N=E.length;G<N;G++)U.push(E[G].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let E=K[X];this.addGroup(E.start,E.count,E.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class H8{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=H2()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,W){J*=this.stride,W*=Q.stride;for(let $=0,Z=this.stride;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=sJ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let W=new this.array.constructor(J.arrayBuffers[Q]),$=new this.constructor(W,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=sJ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let W={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return W.usage=this.usage,W}}function sJ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=H2();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var Z5=new v;class d2{constructor(J,Q,W,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=W,this.normalized=$,this._normalizationScale=J!==void 0?W9(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,W=this.data.count;Q<W;Q++)Z5.fromBufferAttribute(this,Q),Z5.applyMatrix4(J),this.setXYZ(Q,Z5.x,Z5.y,Z5.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)Z5.fromBufferAttribute(this,Q),Z5.applyNormalMatrix(J),this.setXYZ(Q,Z5.x,Z5.y,Z5.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)Z5.fromBufferAttribute(this,Q),Z5.transformDirection(J),this.setXYZ(Q,Z5.x,Z5.y,Z5.z);return this}getComponent(J,Q){let W=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.data.array[J*this.data.stride+this.offset+Q]=W,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){g8("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return new u6(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new d2(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){g8("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):k4(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):_4(J,this.data.array)}}var H3=new v,EK=new v,GK=new h0;class Q2{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,W,$){return this.normal.set(J,Q,W),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,W){let $=H3.subVectors(W,Q).cross(EK.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,W=!0){let $=J.delta(H3),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(W===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),W=this.distanceToPoint(J.end);return Q<0&&W>0||W<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let W=Q||GK.getNormalMatrix(J),$=this.coplanarPoint(H3).applyMatrix4(J),Z=this.normal.applyMatrix3(W).normalize();return this.constant=-$.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var NK=0;class L5 extends K2{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:NK++}),this.uuid=H2(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let W=J[Q];if(W===void 0){C0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){C0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(W);else if($&&$.isVector2&&(W&&W.isVector2)||$&&$.isEuler&&(W&&W.isEuler)||$&&$.isVector3&&(W&&W.isVector3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let W={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(W.uuid=this.uuid,W.type=this.type,W.blending=this.blending,W.side=this.side,W.shadowSide=this.shadowSide,W.vertexColors=this.vertexColors,W.opacity=this.opacity,W.transparent=this.transparent,W.blendSrc=this.blendSrc,W.blendDst=this.blendDst,W.blendEquation=this.blendEquation,W.blendSrcAlpha=this.blendSrcAlpha,W.blendDstAlpha=this.blendDstAlpha,W.blendEquationAlpha=this.blendEquationAlpha,W.blendColor=this.blendColor.getHex(),W.blendAlpha=this.blendAlpha,W.depthFunc=this.depthFunc,W.depthTest=this.depthTest,W.depthWrite=this.depthWrite,W.colorWrite=this.colorWrite,W.clipIntersection=this.clipIntersection,W.clipShadows=this.clipShadows,W.stencilWriteMask=this.stencilWriteMask,W.stencilFunc=this.stencilFunc,W.stencilRef=this.stencilRef,W.stencilFuncMask=this.stencilFuncMask,W.stencilFail=this.stencilFail,W.stencilZFail=this.stencilZFail,W.stencilZPass=this.stencilZPass,W.stencilWrite=this.stencilWrite,W.polygonOffset=this.polygonOffset,W.polygonOffsetFactor=this.polygonOffsetFactor,W.polygonOffsetUnits=this.polygonOffsetUnits,W.dithering=this.dithering,W.alphaTest=this.alphaTest,W.alphaHash=this.alphaHash,W.alphaToCoverage=this.alphaToCoverage,W.premultipliedAlpha=this.premultipliedAlpha,W.forceSinglePass=this.forceSinglePass,W.allowOverride=this.allowOverride,W.visible=this.visible,W.toneMapped=this.toneMapped,W.name=this.name,this.color&&this.color.isColor)W.color=this.color.getHex();if(this.roughness!==void 0)W.roughness=this.roughness;if(this.metalness!==void 0)W.metalness=this.metalness;if(this.sheen!==void 0)W.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)W.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)W.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)W.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)W.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)W.specular=this.specular.getHex();if(this.specularIntensity!==void 0)W.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)W.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)W.shininess=this.shininess;if(this.clearcoat!==void 0)W.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)W.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)W.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)W.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)W.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)W.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)W.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,W.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)W.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)W.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)W.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)W.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)W.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)W.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)W.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)W.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)W.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)W.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)W.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)W.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)W.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)W.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)W.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)W.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)W.lightMap=this.lightMap.toJSON(J).uuid,W.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)W.aoMap=this.aoMap.toJSON(J).uuid,W.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)W.bumpMap=this.bumpMap.toJSON(J).uuid,W.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)W.normalMap=this.normalMap.toJSON(J).uuid,W.normalMapType=this.normalMapType,W.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)W.displacementMap=this.displacementMap.toJSON(J).uuid,W.displacementScale=this.displacementScale,W.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)W.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)W.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)W.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)W.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)W.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)W.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(W.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)W.combine=this.combine}if(this.envMapRotation!==void 0)W.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)W.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)W.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)W.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)W.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)W.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)W.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)W.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)W.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)W.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)W.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)W.size=this.size;if(this.sizeAttenuation!==void 0)W.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)W.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)W.rotation=this.rotation;if(this.depthPacking!==void 0)W.depthPacking=this.depthPacking;if(this.linewidth!==void 0)W.linewidth=this.linewidth;if(this.linecap!==void 0)W.linecap=this.linecap;if(this.linejoin!==void 0)W.linejoin=this.linejoin;if(this.dashSize!==void 0)W.dashSize=this.dashSize;if(this.gapSize!==void 0)W.gapSize=this.gapSize;if(this.scale!==void 0)W.scale=this.scale;if(this.wireframe!==void 0)W.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)W.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)W.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)W.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)W.flatShading=this.flatShading;if(this.fog!==void 0)W.fog=this.fog;if(Object.keys(this.userData).length>0)W.userData=this.userData;function $(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=$(J.textures),K=$(J.images);if(Z.length>0)W.textures=Z;if(K.length>0)W.images=K}return W}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new I0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((W)=>new Q2().fromJSON(W));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];this.normalScale=new v0().fromArray(W)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new v0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,W=null;if(Q!==null){let $=Q.length;W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Q[Z].clone()}return this.clippingPlanes=W,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class s8 extends L5{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var g7,w8=new v,p7=new v,l7=new v,m7=new v0,T8=new v0,DW=new T0,_1=new v,S8=new v,z1=new v,iJ=new v0,Y3=new v0,oJ=new v0;class Y9 extends R6{constructor(J=new s8){super();if(this.isSprite=!0,this.type="Sprite",g7===void 0){g7=new C6;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),W=new H8(Q,5);g7.setIndex([0,1,2,0,2,3]),g7.setAttribute("position",new d2(W,3,0,!1)),g7.setAttribute("uv",new d2(W,2,3,!1))}this.geometry=g7,this.material=J,this.center=new v0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)y0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(p7.setFromMatrixScale(this.matrixWorld),DW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),l7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)p7.multiplyScalar(-l7.z);let W=this.material.rotation,$,Z;if(W!==0)Z=Math.cos(W),$=Math.sin(W);let K=this.center;C1(_1.set(-0.5,-0.5,0),l7,K,p7,$,Z),C1(S8.set(0.5,-0.5,0),l7,K,p7,$,Z),C1(z1.set(0.5,0.5,0),l7,K,p7,$,Z),iJ.set(0,0),Y3.set(1,0),oJ.set(1,1);let H=J.ray.intersectTriangle(_1,S8,z1,!1,w8);if(H===null){if(C1(S8.set(-0.5,0.5,0),l7,K,p7,$,Z),Y3.set(0,1),H=J.ray.intersectTriangle(_1,z1,S8,!1,w8),H===null)return}let Y=J.ray.origin.distanceTo(w8);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:w8.clone(),uv:C5.getInterpolation(w8,_1,S8,z1,iJ,Y3,oJ,new v0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function C1(J,Q,W,$,Z,K){if(m7.subVectors(J,W).addScalar(0.5).multiply($),Z!==void 0)T8.x=K*m7.x-Z*m7.y,T8.y=Z*m7.x+K*m7.y;else T8.copy(m7);J.copy(Q),J.x+=T8.x,J.y+=T8.y,J.applyMatrix4(DW)}var C2=new v,X3=new v,P1=new v,I1=new v;class Y8{constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,C2)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let W=Q.dot(this.direction);if(W<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,W)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=C2.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return C2.copy(this.origin).addScaledVector(this.direction,Q),C2.distanceToSquared(J)}distanceSqToSegment(J,Q,W,$){X3.copy(J).add(Q).multiplyScalar(0.5),P1.copy(Q).sub(J).normalize(),I1.copy(this.origin).sub(X3);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(P1),H=I1.dot(this.direction),Y=-I1.dot(P1),X=I1.lengthSq(),U=Math.abs(1-K*K),E,G,N,F;if(U>0)if(E=K*Y-H,G=K*H-Y,F=Z*U,E>=0)if(G>=-F)if(G<=F){let q=1/U;E*=q,G*=q,N=E*(E+K*G+2*H)+G*(K*E+G+2*Y)+X}else G=Z,E=Math.max(0,-(K*G+H)),N=-E*E+G*(G+2*Y)+X;else G=-Z,E=Math.max(0,-(K*G+H)),N=-E*E+G*(G+2*Y)+X;else if(G<=-F)E=Math.max(0,-(-K*Z+H)),G=E>0?-Z:Math.min(Math.max(-Z,-Y),Z),N=-E*E+G*(G+2*Y)+X;else if(G<=F)E=0,G=Math.min(Math.max(-Z,-Y),Z),N=G*(G+2*Y)+X;else E=Math.max(0,-(K*Z+H)),G=E>0?Z:Math.min(Math.max(-Z,-Y),Z),N=-E*E+G*(G+2*Y)+X;else G=K>0?-Z:Z,E=Math.max(0,-(K*G+H)),N=-E*E+G*(G+2*Y)+X;if(W)W.copy(this.origin).addScaledVector(this.direction,E);if($)$.copy(X3).addScaledVector(P1,G);return N}intersectSphere(J,Q){if(J.radius<0)return null;C2.subVectors(J.center,this.origin);let W=C2.dot(this.direction),$=C2.dot(C2)-W*W,Z=J.radius*J.radius;if($>Z)return null;let K=Math.sqrt(Z-$),H=W-K,Y=W+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let W=-(this.origin.dot(J.normal)+J.constant)/Q;return W>=0?W:null}intersectPlane(J,Q){let W=this.distanceToPlane(J);if(W===null)return null;return this.at(W,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let W,$,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,E=1/this.direction.z,G=this.origin;if(X>=0)W=(J.min.x-G.x)*X,$=(J.max.x-G.x)*X;else W=(J.max.x-G.x)*X,$=(J.min.x-G.x)*X;if(U>=0)Z=(J.min.y-G.y)*U,K=(J.max.y-G.y)*U;else Z=(J.max.y-G.y)*U,K=(J.min.y-G.y)*U;if(W>K||Z>$)return null;if(Z>W||isNaN(W))W=Z;if(K<$||isNaN($))$=K;if(E>=0)H=(J.min.z-G.z)*E,Y=(J.max.z-G.z)*E;else H=(J.max.z-G.z)*E,Y=(J.min.z-G.z)*E;if(W>Y||H>$)return null;if(H>W||W!==W)W=H;if(Y<$||$!==$)$=Y;if($<0)return null;return this.at(W>=0?W:$,Q)}intersectsBox(J){return this.intersectBox(J,C2)!==null}intersectTriangle(J,Q,W,$,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,E=J.x-K.x,G=J.y-K.y,N=J.z-K.z,F=Q.x-K.x,q=Q.y-K.y,M=Q.z-K.z,O=W.x-K.x,R=W.y-K.y,D=W.z-K.z,C=Math.abs(Y),V=Math.abs(X),_=Math.abs(U),I,L,z,T,p,j,g,o,A,c,a,b;if(C>=V&&C>=_)if(z=Y,j=E,A=F,b=O,Y>=0)I=X,L=U,T=G,p=N,g=q,o=M,c=R,a=D;else I=U,L=X,T=N,p=G,g=M,o=q,c=D,a=R;else if(V>=_)if(z=X,j=G,A=q,b=R,X>=0)I=U,L=Y,T=N,p=E,g=M,o=F,c=D,a=O;else I=Y,L=U,T=E,p=N,g=F,o=M,c=O,a=D;else if(z=U,j=N,A=M,b=D,U>=0)I=Y,L=X,T=E,p=G,g=F,o=q,c=O,a=R;else I=X,L=Y,T=G,p=E,g=q,o=F,c=R,a=O;if(z===0)return null;let K0=I/z,u=L/z,t=1/z,W0=T-K0*j,k0=p-u*j,i=g-K0*A,Q0=o-u*A,D0=c-K0*b,w0=a-u*b,S0=D0*Q0-w0*i,B0=W0*w0-k0*D0,H6=i*k0-Q0*W0;if($){if(S0<0||B0<0||H6<0)return null}else if((S0<0||B0<0||H6<0)&&(S0>0||B0>0||H6>0))return null;let c0=S0+B0+H6;if(c0===0)return null;let b0=t*(S0*j+B0*A+H6*b);if(c0>0?b0<0:b0>0)return null;return this.at(b0/c0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class M5 extends L5{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new I0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new x5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var aJ=new T0,U7=new Y8,A1=new w5,rJ=new v,w1=new v,T1=new v,S1=new v,U3=new v,j1=new v,tJ=new v,v1=new v;class l6 extends R6{constructor(J=new C6,Q=new M5){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let W=this.geometry,$=W.attributes.position,Z=W.morphAttributes.position,K=W.morphTargetsRelative;Q.fromBufferAttribute($,J);let H=this.morphTargetInfluences;if(Z&&H){j1.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],E=Z[Y];if(U===0)continue;if(U3.fromBufferAttribute(E,J),K)j1.addScaledVector(U3,U);else j1.addScaledVector(U3.sub(Q),U)}Q.add(j1)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.material,Z=this.matrixWorld;if($===void 0)return;if(W.boundingSphere===null)W.computeBoundingSphere();if(A1.copy(W.boundingSphere),A1.applyMatrix4(Z),U7.copy(J.ray).recast(J.near),A1.containsPoint(U7.origin)===!1){if(U7.intersectSphere(A1,rJ)===null)return;if(U7.origin.distanceToSquared(rJ)>(J.far-J.near)**2)return}if(aJ.copy(Z).invert(),U7.copy(J.ray).applyMatrix4(aJ),W.boundingBox!==null){if(U7.intersectsBox(W.boundingBox)===!1)return}this._computeIntersections(J,Q,U7)}_computeIntersections(J,Q,W){let $,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,E=Z.attributes.normal,G=Z.groups,N=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let F=0,q=G.length;F<q;F++){let M=G[F],O=K[M.materialIndex],R=Math.max(M.start,N.start),D=Math.min(H.count,Math.min(M.start+M.count,N.start+N.count));for(let C=R,V=D;C<V;C+=3){let _=H.getX(C),I=H.getX(C+1),L=H.getX(C+2);if($=y1(this,O,J,W,X,U,E,_,I,L),$)$.faceIndex=Math.floor(C/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let F=Math.max(0,N.start),q=Math.min(H.count,N.start+N.count);for(let M=F,O=q;M<O;M+=3){let R=H.getX(M),D=H.getX(M+1),C=H.getX(M+2);if($=y1(this,K,J,W,X,U,E,R,D,C),$)$.faceIndex=Math.floor(M/3),Q.push($)}}else if(Y!==void 0)if(Array.isArray(K))for(let F=0,q=G.length;F<q;F++){let M=G[F],O=K[M.materialIndex],R=Math.max(M.start,N.start),D=Math.min(Y.count,Math.min(M.start+M.count,N.start+N.count));for(let C=R,V=D;C<V;C+=3){let _=C,I=C+1,L=C+2;if($=y1(this,O,J,W,X,U,E,_,I,L),$)$.faceIndex=Math.floor(C/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let F=Math.max(0,N.start),q=Math.min(Y.count,N.start+N.count);for(let M=F,O=q;M<O;M+=3){let R=M,D=M+1,C=M+2;if($=y1(this,K,J,W,X,U,E,R,D,C),$)$.faceIndex=Math.floor(M/3),Q.push($)}}}}function FK(J,Q,W,$,Z,K,H,Y){let X;if(Q.side===1)X=$.intersectTriangle(H,K,Z,!0,Y);else X=$.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;v1.copy(Y),v1.applyMatrix4(J.matrixWorld);let U=W.ray.origin.distanceTo(v1);if(U<W.near||U>W.far)return null;return{distance:U,point:v1.clone(),object:J}}function y1(J,Q,W,$,Z,K,H,Y,X,U){J.getVertexPosition(Y,w1),J.getVertexPosition(X,T1),J.getVertexPosition(U,S1);let E=FK(J,Q,W,$,w1,T1,S1,tJ);if(E){let G=new v;if(C5.getBarycoord(tJ,w1,T1,S1,G),Z)E.uv=C5.getInterpolatedAttribute(Z,Y,X,U,G,new v0);if(K)E.uv1=C5.getInterpolatedAttribute(K,Y,X,U,G,new v0);if(H){if(E.normal=C5.getInterpolatedAttribute(H,Y,X,U,G,new v),E.normal.dot($.direction)>0)E.normal.multiplyScalar(-1)}let N={a:Y,b:X,c:U,normal:new v,materialIndex:0};C5.getNormal(w1,T1,S1,N.normal),E.face=N,E.barycoord=G}return E}var j8=new G6,eJ=new G6,JQ=new G6,qK=new G6,QQ=new T0,h1=new v,E3=new w5,WQ=new T0,G3=new Y8;class X9 extends l6{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new T0,this.bindMatrixInverse=new T0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new R5;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,h1),this.boundingBox.expandByPoint(h1)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new w5;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,h1),this.boundingSphere.expandByPoint(h1)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let W=this.material,$=this.matrixWorld;if(W===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(E3.copy(this.boundingSphere),E3.applyMatrix4($),J.ray.intersectsSphere(E3)===!1)return;if(WQ.copy($).invert(),G3.copy(J.ray).applyMatrix4(WQ),this.boundingBox!==null){if(G3.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,G3)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new G6,Q=this.geometry.attributes.skinWeight;for(let W=0,$=Q.count;W<$;W++){J.fromBufferAttribute(Q,W);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW(W,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else C0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let W=this.skeleton,$=this.geometry;if(eJ.fromBufferAttribute($.attributes.skinIndex,J),JQ.fromBufferAttribute($.attributes.skinWeight,J),Q.isVector4)j8.copy(Q),Q.set(0,0,0,0);else j8.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);j8.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=JQ.getComponent(Z);if(K!==0){let H=eJ.getComponent(Z);QQ.multiplyMatrices(W.bones[H].matrixWorld,W.boneInverses[H]),Q.addScaledVector(qK.copy(j8).applyMatrix4(QQ),K)}}if(Q.isVector4)Q.w=j8.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class i8 extends R6{constructor(){super();this.isBone=!0,this.type="Bone"}}class o8 extends z6{constructor(J=null,Q=1,W=1,$,Z,K,H,Y,X=1003,U=1003,E,G){super(null,K,H,Y,X,U,$,Z,E,G);this.isDataTexture=!0,this.image={data:J,width:Q,height:W},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var $Q=new T0,OK=new T0;class a8{constructor(J=[],Q=[]){this.uuid=H2(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){C0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let W=0,$=this.bones.length;W<$;W++)this.boneInverses.push(new T0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let W=new T0;if(this.bones[J])W.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(W)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W)W.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W){if(W.parent&&W.parent.isBone)W.matrix.copy(W.parent.matrixWorld).invert(),W.matrix.multiply(W.matrixWorld);else W.matrix.copy(W.matrixWorld);W.matrix.decompose(W.position,W.quaternion,W.scale)}}}update(){let J=this.bones,Q=this.boneInverses,W=this.boneMatrices,$=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:OK;$Q.multiplyMatrices(H,Q[Z]),$Q.toArray(W,Z*16)}if($!==null)$.needsUpdate=!0}clone(){return new a8(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let W=new o8(Q,J,J,1023,1015);return W.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=W,this}getBoneByName(J){for(let Q=0,W=this.bones.length;Q<W;Q++){let $=this.bones[Q];if($.name===J)return $}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let W=0,$=J.bones.length;W<$;W++){let Z=J.bones[W],K=Q[Z];if(K===void 0)C0("Skeleton: No bone found with UUID:",Z),K=new i8;this.bones.push(K),this.boneInverses.push(new T0().fromArray(J.boneInverses[W]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,W=this.boneInverses;for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];J.bones.push(K.uuid);let H=W[$];J.boneInverses.push(H.toArray())}return J}}class u2 extends u6{constructor(J,Q,W,$=1){super(J,Q,W);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var d7=new T0,ZQ=new T0,f1=[],KQ=new R5,RK=new T0,v8=new l6,y8=new w5;class X8 extends l6{constructor(J,Q,W){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new u2(new Float32Array(W*16),16),this.instanceColor=null,this.morphTexture=null,this.count=W,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<W;$++)this.setMatrixAt($,RK)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new R5;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,d7),KQ.copy(J.boundingBox).applyMatrix4(d7),this.boundingBox.union(KQ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new w5;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,d7),y8.copy(J.boundingSphere).applyMatrix4(d7),this.boundingSphere.union(y8)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let W=Q.morphTargetInfluences,$=this.morphTexture.source.data.data,Z=W.length+1,K=J*Z+1;for(let H=0;H<W.length;H++)W[H]=$[K+H]}raycast(J,Q){let W=this.matrixWorld,$=this.count;if(v8.geometry=this.geometry,v8.material=this.material,v8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(y8.copy(this.boundingSphere),y8.applyMatrix4(W),J.ray.intersectsSphere(y8)===!1)return;for(let Z=0;Z<$;Z++){this.getMatrixAt(Z,d7),ZQ.multiplyMatrices(W,d7),v8.matrixWorld=ZQ,v8.raycast(J,f1);for(let K=0,H=f1.length;K<H;K++){let Y=f1[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}f1.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new u2(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let W=Q.morphTargetInfluences,$=W.length+1;if(this.morphTexture===null)this.morphTexture=new o8(new Float32Array($*this.count),$,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<W.length;X++)K+=W[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=$*J;return Z[Y]=H,Z.set(W,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var E7=new w5,LK=new v0(0.5,0.5),x1=new v;class F7{constructor(J=new Q2,Q=new Q2,W=new Q2,$=new Q2,Z=new Q2,K=new Q2){this.planes=[J,Q,W,$,Z,K]}set(J,Q,W,$,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(W),H[3].copy($),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let W=0;W<6;W++)Q[W].copy(J.planes[W]);return this}setFromProjectionMatrix(J,Q=2000,W=!1){let $=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],E=Z[5],G=Z[6],N=Z[7],F=Z[8],q=Z[9],M=Z[10],O=Z[11],R=Z[12],D=Z[13],C=Z[14],V=Z[15];if($[0].setComponents(X-K,N-U,O-F,V-R).normalize(),$[1].setComponents(X+K,N+U,O+F,V+R).normalize(),$[2].setComponents(X+H,N+E,O+q,V+D).normalize(),$[3].setComponents(X-H,N-E,O-q,V-D).normalize(),W)$[4].setComponents(Y,G,M,C).normalize(),$[5].setComponents(X-Y,N-G,O-M,V-C).normalize();else if($[4].setComponents(X-Y,N-G,O-M,V-C).normalize(),Q===2000)$[5].setComponents(X+Y,N+G,O+M,V+C).normalize();else if(Q===2001)$[5].setComponents(Y,G,M,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();E7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();E7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(E7)}intersectsSprite(J){E7.center.set(0,0,0);let Q=LK.distanceTo(J.center);return E7.radius=0.7071067811865476+Q,E7.applyMatrix4(J.matrixWorld),this.intersectsSphere(E7)}intersectsSphere(J){let Q=this.planes,W=J.center,$=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(W)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let W=0;W<6;W++){let $=Q[W];if(x1.x=$.normal.x>0?J.max.x:J.min.x,x1.y=$.normal.y>0?J.max.y:J.min.y,x1.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(x1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var HQ=new T0;class U9{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,W=this._frustums;for(let $=0;$<Q.length;$++){let Z=Q[$];if(HQ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W[$]===void 0)W[$]=new F7;W[$].setFromProjectionMatrix(HQ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,W=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new F7;Q[$].copy(W[$])}return this._count=J._count,this}clone(){return new U9().copy(this)}}class r8 extends L5{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new I0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var u1=new v,c1=new v,YQ=new T0,h8=new Y8,b1=new w5,N3=new v,XQ=new v;class U8 extends R6{constructor(J=new C6,Q=new r8){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[0];for(let $=1,Z=Q.count;$<Z;$++)u1.fromBufferAttribute(Q,$-1),c1.fromBufferAttribute(Q,$),W[$]=W[$-1],W[$]+=u1.distanceTo(c1);J.setAttribute("lineDistance",new B6(W,1))}else C0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Line.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(b1.copy(W.boundingSphere),b1.applyMatrix4($),b1.radius+=Z,J.ray.intersectsSphere(b1)===!1)return;YQ.copy($).invert(),h8.copy(J.ray).applyMatrix4(YQ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=W.index,G=W.attributes.position;if(U!==null){let N=Math.max(0,K.start),F=Math.min(U.count,K.start+K.count);for(let q=N,M=F-1;q<M;q+=X){let O=U.getX(q),R=U.getX(q+1),D=g1(this,J,h8,Y,O,R,q);if(D)Q.push(D)}if(this.isLineLoop){let q=U.getX(F-1),M=U.getX(N),O=g1(this,J,h8,Y,q,M,F-1);if(O)Q.push(O)}}else{let N=Math.max(0,K.start),F=Math.min(G.count,K.start+K.count);for(let q=N,M=F-1;q<M;q+=X){let O=g1(this,J,h8,Y,q,q+1,q);if(O)Q.push(O)}if(this.isLineLoop){let q=g1(this,J,h8,Y,F-1,N,F-1);if(q)Q.push(q)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function g1(J,Q,W,$,Z,K,H){let Y=J.geometry.attributes.position;if(u1.fromBufferAttribute(Y,Z),c1.fromBufferAttribute(Y,K),W.distanceSqToSegment(u1,c1,N3,XQ)>$)return;N3.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(N3);if(U<Q.near||U>Q.far)return;return{distance:U,point:XQ.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var UQ=new v,EQ=new v;class E9 extends U8{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[];for(let $=0,Z=Q.count;$<Z;$+=2)UQ.fromBufferAttribute(Q,$),EQ.fromBufferAttribute(Q,$+1),W[$]=$===0?0:W[$-1],W[$+1]=W[$]+UQ.distanceTo(EQ);J.setAttribute("lineDistance",new B6(W,1))}else C0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class G9 extends U8{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class D7 extends L5{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var GQ=new T0,O3=new Y8,p1=new w5,l1=new v;class B7 extends R6{constructor(J=new C6,Q=new D7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Points.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(p1.copy(W.boundingSphere),p1.applyMatrix4($),p1.radius+=Z,J.ray.intersectsSphere(p1)===!1)return;GQ.copy($).invert(),O3.copy(J.ray).applyMatrix4(GQ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=W.index,E=W.attributes.position;if(X!==null){let G=Math.max(0,K.start),N=Math.min(X.count,K.start+K.count);for(let F=G,q=N;F<q;F++){let M=X.getX(F);l1.fromBufferAttribute(E,M),NQ(l1,M,Y,$,J,Q,this)}}else{let G=Math.max(0,K.start),N=Math.min(E.count,K.start+K.count);for(let F=G,q=N;F<q;F++)l1.fromBufferAttribute(E,F),NQ(l1,F,Y,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function NQ(J,Q,W,$,Z,K,H){let Y=O3.distanceSqToPoint(J);if(Y<W){let X=new v;O3.closestPointToPoint(J,X),X.applyMatrix4($);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class N9 extends z6{constructor(J=[],Q=301,W,$,Z,K,H,Y,X,U){super(J,Q,W,$,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class E8 extends z6{constructor(J,Q,W,$,Z,K,H,Y,X){super(J,Q,W,$,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class X2 extends z6{constructor(J,Q,W=1014,$,Z,K,H=1003,Y=1003,X,U=1026,E=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:J,height:Q,depth:E};super(G,$,Z,K,H,Y,U,W,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new u8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class F9 extends X2{constructor(J,Q=1014,W=301,$,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},E=[U,U,U,U,U,U];super(J,J,Q,W,$,Z,K,H,Y,X);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class q9 extends z6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class i2 extends C6{constructor(J=1,Q=1,W=1,$=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:W,widthSegments:$,heightSegments:Z,depthSegments:K};let H=this;$=Math.floor($),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],E=[],G=0,N=0;F("z","y","x",-1,-1,W,Q,J,K,Z,0),F("z","y","x",1,-1,W,Q,-J,K,Z,1),F("x","z","y",1,1,J,W,Q,$,K,2),F("x","z","y",1,-1,J,W,-Q,$,K,3),F("x","y","z",1,-1,J,Q,W,$,Z,4),F("x","y","z",-1,-1,J,Q,-W,$,Z,5),this.setIndex(Y),this.setAttribute("position",new B6(X,3)),this.setAttribute("normal",new B6(U,3)),this.setAttribute("uv",new B6(E,2));function F(q,M,O,R,D,C,V,_,I,L,z){let T=C/I,p=V/L,j=C/2,g=V/2,o=_/2,A=I+1,c=L+1,a=0,b=0,K0=new v;for(let u=0;u<c;u++){let t=u*p-g;for(let W0=0;W0<A;W0++){let k0=W0*T-j;K0[q]=k0*R,K0[M]=t*D,K0[O]=o,X.push(K0.x,K0.y,K0.z),K0[q]=0,K0[M]=0,K0[O]=_>0?1:-1,U.push(K0.x,K0.y,K0.z),E.push(W0/I),E.push(1-u/L),a+=1}}for(let u=0;u<L;u++)for(let t=0;t<I;t++){let W0=G+t+A*u,k0=G+t+A*(u+1),i=G+(t+1)+A*(u+1),Q0=G+(t+1)+A*u;Y.push(W0,k0,Q0),Y.push(k0,i,Q0),b+=6}H.addGroup(N,b,z),N+=b,G+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i2(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class U2 extends C6{constructor(J=1,Q=1,W=1,$=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:W,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;$=Math.floor($),Z=Math.floor(Z);let U=[],E=[],G=[],N=[],F=0,q=[],M=W/2,O=0;if(R(),K===!1){if(J>0)D(!0);if(Q>0)D(!1)}this.setIndex(U),this.setAttribute("position",new B6(E,3)),this.setAttribute("normal",new B6(G,3)),this.setAttribute("uv",new B6(N,2));function R(){let C=new v,V=new v,_=0,I=(Q-J)/W;for(let L=0;L<=Z;L++){let z=[],T=L/Z,p=T*(Q-J)+J;for(let j=0;j<=$;j++){let g=j/$,o=g*Y+H,A=Math.sin(o),c=Math.cos(o);V.x=p*A,V.y=-T*W+M,V.z=p*c,E.push(V.x,V.y,V.z),C.set(A,I,c).normalize(),G.push(C.x,C.y,C.z),N.push(g,1-T),z.push(F++)}q.push(z)}for(let L=0;L<$;L++)for(let z=0;z<Z;z++){let T=q[z][L],p=q[z+1][L],j=q[z+1][L+1],g=q[z][L+1];if(J>0||z!==0)U.push(T,p,g),_+=3;if(Q>0||z!==Z-1)U.push(p,j,g),_+=3}X.addGroup(O,_,0),O+=_}function D(C){let V=F,_=new v0,I=new v,L=0,z=C===!0?J:Q,T=C===!0?1:-1;for(let j=1;j<=$;j++)E.push(0,M*T,0),G.push(0,T,0),N.push(0.5,0.5),F++;let p=F;for(let j=0;j<=$;j++){let o=j/$*Y+H,A=Math.cos(o),c=Math.sin(o);I.x=z*c,I.y=M*T,I.z=z*A,E.push(I.x,I.y,I.z),G.push(0,T,0),_.x=A*0.5+0.5,_.y=c*0.5*T+0.5,N.push(_.x,_.y),F++}for(let j=0;j<$;j++){let g=V+j,o=p+j;if(C===!0)U.push(o,o+1,g);else U.push(o+1,o,g);L+=3}X.addGroup(O,L,C===!0?1:2),O+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new U2(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class T5 extends C6{constructor(J=1,Q=1,W=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:W,heightSegments:$};let Z=J/2,K=Q/2,H=Math.floor(W),Y=Math.floor($),X=H+1,U=Y+1,E=J/H,G=Q/Y,N=[],F=[],q=[],M=[];for(let O=0;O<U;O++){let R=O*G-K;for(let D=0;D<X;D++){let C=D*E-Z;F.push(C,-R,0),q.push(0,0,1),M.push(D/H),M.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let R=0;R<H;R++){let D=R+X*O,C=R+X*(O+1),V=R+1+X*(O+1),_=R+1+X*O;N.push(D,C,_),N.push(C,V,_)}this.setIndex(N),this.setAttribute("position",new B6(F,3)),this.setAttribute("normal",new B6(q,3)),this.setAttribute("uv",new B6(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T5(J.width,J.height,J.widthSegments,J.heightSegments)}}class t8 extends C6{constructor(J=1,Q=0.4,W=12,$=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:W,tubularSegments:$,arc:Z,thetaStart:K,thetaLength:H},W=Math.floor(W),$=Math.floor($);let Y=[],X=[],U=[],E=[],G=new v,N=new v,F=new v;for(let q=0;q<=W;q++){let M=K+q/W*H;for(let O=0;O<=$;O++){let R=O/$*Z;N.x=(J+Q*Math.cos(M))*Math.cos(R),N.y=(J+Q*Math.cos(M))*Math.sin(R),N.z=Q*Math.sin(M),X.push(N.x,N.y,N.z),G.x=J*Math.cos(R),G.y=J*Math.sin(R),F.subVectors(N,G).normalize(),U.push(F.x,F.y,F.z),E.push(O/$),E.push(q/W)}}for(let q=1;q<=W;q++)for(let M=1;M<=$;M++){let O=($+1)*q+M-1,R=($+1)*(q-1)+M-1,D=($+1)*(q-1)+M,C=($+1)*q+M;Y.push(O,R,C),Y.push(R,D,C)}this.setIndex(Y),this.setAttribute("position",new B6(X,3)),this.setAttribute("normal",new B6(U,3)),this.setAttribute("uv",new B6(E,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function k7(J){let Q={};for(let W in J){Q[W]={};for(let $ in J[W]){let Z=J[W][$];if(FQ(Z))if(Z.isRenderTargetTexture)C0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[W][$]=null;else Q[W][$]=Z.clone();else if(Array.isArray(Z))if(FQ(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[W][$]=K}else Q[W][$]=Z.slice();else Q[W][$]=Z}}return Q}function Q5(J){let Q={};for(let W=0;W<J.length;W++){let $=k7(J[W]);for(let Z in $)Q[Z]=$[Z]}return Q}function FQ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function MK(J){let Q=[];for(let W=0;W<J.length;W++)Q.push(J[W].clone());return Q}function I4(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return d0.workingColorSpace}var BW={clone:k7,merge:Q5},VK=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DK=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class V5 extends L5{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VK,this.fragmentShader=DK,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=k7(J.uniforms),this.uniformsGroups=MK(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let K=this.uniforms[$].value;if(K&&K.isTexture)Q.uniforms[$]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[$]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[$]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[$]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[$]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[$]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[$]={type:"m4",value:K.toArray()};else Q.uniforms[$]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let W={};for(let $ in this.extensions)if(this.extensions[$]===!0)W[$]=!0;if(Object.keys(W).length>0)Q.extensions=W;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let W in J.uniforms){let $=J.uniforms[W];switch(this.uniforms[W]={},$.type){case"t":this.uniforms[W].value=Q[$.value]||null;break;case"c":this.uniforms[W].value=new I0().setHex($.value);break;case"v2":this.uniforms[W].value=new v0().fromArray($.value);break;case"v3":this.uniforms[W].value=new v().fromArray($.value);break;case"v4":this.uniforms[W].value=new G6().fromArray($.value);break;case"m3":this.uniforms[W].value=new h0().fromArray($.value);break;case"m4":this.uniforms[W].value=new T0().fromArray($.value);break;default:this.uniforms[W].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)this.extensions[W]=J.extensions[W];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class A4 extends V5{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class o2 extends L5{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new I0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new v0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new x5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class D5 extends o2{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new v0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return s0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new I0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return G7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){G7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class w4 extends L5{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class T4 extends L5{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function m2(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function f8(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function BK(J){function Q(Z,K){return J[Z]-J[K]}let W=J.length,$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Z;return $.sort(Q),$}function qQ(J,Q,W){let $=J.length,Z=new J.constructor($);for(let K=0,H=0;H!==$;++K){let Y=W[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function kK(J,Q,W,$){let Z=1,K=J[0];while(K!==void 0&&K[$]===void 0)K=J[Z++];if(K===void 0)return;let H=K[$];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[$],H!==void 0)Q.push(K.time),H.toArray(W,W.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(H);K=J[Z++]}while(K!==void 0)}class S2{constructor(J,Q,W,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(W),this.sampleValues=Q,this.valueSize=W,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,W=this._cachedIndex,$=Q[W],Z=Q[W-1];J:{Q:{let K;W:{$:if(!(J<$)){for(let H=W+2;;){if($===void 0){if(J<Z)break $;return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}if(W===H)break;if(Z=$,$=Q[++W],J<$)break Q}K=Q.length;break W}if(!(J>=Z)){let H=Q[1];if(J<H)W=2,Z=H;for(let Y=W-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===Y)break;if($=Z,Z=Q[--W-1],J>=Z)break Q}K=W,W=0;break W}break J}while(W<K){let H=W+K>>>1;if(J<Q[H])K=H;else W=H+1}if($=Q[W],Z=Q[W-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}this._cachedIndex=W,this.intervalChanged_(W,Z,$)}return this.interpolate_(W,Z,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$;for(let K=0;K!==$;++K)Q[K]=W[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class S4 extends S2{constructor(J,Q,W,$){super(J,Q,W,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,W){let $=this.parameterPositions,Z=J-2,K=J+1,H=$[Z],Y=$[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-W;break;case 2402:Z=$.length-2,H=Q+$[Z]-$[Z+1];break;default:Z=J,H=W}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*W-Q;break;case 2402:K=1,Y=W+$[1]-$[0];break;default:K=J-1,Y=Q}let X=(W-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-W),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,E=this._offsetNext,G=this._weightPrev,N=this._weightNext,F=(W-Q)/($-Q),q=F*F,M=q*F,O=-G*M+2*G*q-G*F,R=(1+G)*M+(-1.5-2*G)*q+(-0.5+G)*F+1,D=(-1-N)*M+(1.5+N)*q+0.5*F,C=N*M-N*q;for(let V=0;V!==H;++V)Z[V]=O*K[U+V]+R*K[X+V]+D*K[Y+V]+C*K[E+V];return Z}}class O9 extends S2{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=(W-Q)/($-Q),E=1-U;for(let G=0;G!==H;++G)Z[G]=K[X+G]*E+K[Y+G]*U;return Z}}class j4 extends S2{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class v4 extends S2{interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,E=this.outTangents;if(!U||!E){let F=(W-Q)/($-Q),q=1-F;for(let M=0;M!==H;++M)Z[M]=K[X+M]*q+K[Y+M]*F;return Z}let G=H*2,N=J-1;for(let F=0;F!==H;++F){let q=K[X+F],M=K[Y+F],O=N*G+F*2,R=E[O],D=E[O+1],C=J*G+F*2,V=U[C],_=U[C+1],I=zK(W,Q,R,V,$);Z[F]=kW(I,q,D,_,M)}return Z}}function kW(J,Q,W,$,Z){let K=1-J;return K*K*K*Q+3*K*K*J*W+3*K*J*J*$+J*J*J*Z}function _K(J,Q,W,$,Z){let K=1-J;return 3*K*K*(W-Q)+6*K*J*($-W)+3*J*J*(Z-$)}function zK(J,Q,W,$,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=kW(K,Q,W,$,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=_K(K,Q,W,$,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class S5{constructor(J,Q,W,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=m2(Q,this.TimeBufferType),this.values=m2(W,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,W;if(Q.toJSON!==this.toJSON)W=Q.toJSON(J);else{W={name:J.name,times:m2(J.times,Array),values:m2(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)W.interpolation=$;if(f8(J.settings))W.settings={inTangents:m2(J.settings.inTangents,Array),outTangents:m2(J.settings.outTangents,Array)}}return W.type=J.ValueTypeName,W}InterpolantFactoryMethodDiscrete(J){return new j4(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new O9(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new S4(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new v4(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let W="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(W);return C0("KeyframeTrack:",W),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]+=J;if(f8(this.settings))OQ(this.settings.inTangents,J),OQ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]*=J;if(f8(this.settings))RQ(this.settings.inTangents,J),RQ(this.settings.outTangents,J)}return this}trim(J,Q){let W=this.times,$=W.length,Z=0,K=$-1;while(Z!==$&&W[Z]<J)++Z;while(K!==-1&&W[K]>Q)--K;if(++K,Z!==0||K!==$){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=W.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)y0("KeyframeTrack: Invalid value size in track.",this),J=!1;let W=this.times,$=this.values,Z=W.length;if(Z===0)y0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=W[H];if(typeof Y==="number"&&isNaN(Y)){y0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){y0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if($!==void 0){if(hZ($))for(let H=0,Y=$.length;H!==Y;++H){let X=$[H];if(isNaN(X)){y0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),W=this.getValueSize(),$=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!$){let E=H*W,G=E-W,N=E+W;for(let F=0;F!==W;++F){let q=Q[E+F];if(q!==Q[G+F]||q!==Q[N+F]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let E=H*W,G=K*W;for(let N=0;N!==W;++N)Q[G+N]=Q[E+N]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*W,Y=K*W,X=0;X!==W;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*W);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,f8(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function OQ(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]+=Q}function RQ(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]*=Q}S5.prototype.ValueTypeName="";S5.prototype.TimeBufferType=Float32Array;S5.prototype.ValueBufferType=Float32Array;S5.prototype.DefaultInterpolation=2301;class a2 extends S5{constructor(J,Q,W){super(J,Q,W)}}a2.prototype.ValueTypeName="bool";a2.prototype.ValueBufferType=Array;a2.prototype.DefaultInterpolation=2300;a2.prototype.InterpolantFactoryMethodLinear=void 0;a2.prototype.InterpolantFactoryMethodSmooth=void 0;class R9 extends S5{constructor(J,Q,W,$){super(J,Q,W,$)}}R9.prototype.ValueTypeName="color";class r2 extends S5{constructor(J,Q,W,$){super(J,Q,W,$)}}r2.prototype.ValueTypeName="number";class y4 extends S2{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=(W-Q)/($-Q),X=J*H;for(let U=X+H;X!==U;X+=4)t0.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class t2 extends S5{constructor(J,Q,W,$){super(J,Q,W,$)}InterpolantFactoryMethodLinear(J){return new y4(this.times,this.values,this.getValueSize(),J)}}t2.prototype.ValueTypeName="quaternion";t2.prototype.InterpolantFactoryMethodSmooth=void 0;class e2 extends S5{constructor(J,Q,W){super(J,Q,W)}}e2.prototype.ValueTypeName="string";e2.prototype.ValueBufferType=Array;e2.prototype.DefaultInterpolation=2300;e2.prototype.InterpolantFactoryMethodLinear=void 0;e2.prototype.InterpolantFactoryMethodSmooth=void 0;class _7 extends S5{constructor(J,Q,W,$){super(J,Q,W,$)}}_7.prototype.ValueTypeName="vector";class a7{constructor(J="",Q=-1,W=[],$=2500){if(this.name=J,this.tracks=W,this.duration=Q,this.blendMode=$,this.uuid=H2(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],W=J.tracks,$=1/(J.fps||1);for(let K=0,H=W.length;K!==H;++K)Q.push(PK(W[K]).scale($));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],W=J.tracks,$={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=W.length;Z!==K;++Z)Q.push(S5.toJSON(W[Z]));return $}static CreateFromMorphTargetSequence(J,Q,W,$){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=BK(Y);if(Y=qQ(Y,1,U),X=qQ(X,1,U),!$&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new r2(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/W))}return new this(J,-1,K)}static findByName(J,Q){let W=J;if(!Array.isArray(J)){let $=J;W=$.geometry&&$.geometry.animations||$.animations}for(let $=0;$<W.length;$++)if(W[$].name===Q)return W[$];return null}static CreateClipsFromMorphTargetSequences(J,Q,W){let $={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let E=U[1],G=$[E];if(!G)$[E]=G=[];G.push(X)}}let K=[];for(let H in $)K.push(this.CreateFromMorphTargetSequence(H,$[H],Q,W));return K}resetDuration(){let J=this.tracks,Q=0;for(let W=0,$=J.length;W!==$;++W){let Z=this.tracks[W];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let W=0;W<this.tracks.length;W++)J.push(this.tracks[W].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function CK(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return r2;case"vector":case"vector2":case"vector3":case"vector4":return _7;case"color":return R9;case"quaternion":return t2;case"bool":case"boolean":return a2;case"string":return e2}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function PK(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=CK(J.type);if(J.times===void 0){let $=[],Z=[];kK(J.keys,$,Z,"value"),J.times=$,J.values=Z}let W;if(Q.parse!==void 0)W=Q.parse(J);else W=new Q(J.name,J.times,J.values,J.interpolation);if(f8(J.settings))W.settings={inTangents:m2(J.settings.inTangents,Float32Array),outTangents:m2(J.settings.outTangents,Float32Array)};return W}var W2={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(LQ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(LQ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function LQ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class h4{constructor(J,Q,W){let $=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=W,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if($.onStart!==void 0)$.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,$.onProgress!==void 0)$.onProgress(U,K,H);if(K===H){if(Z=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,E){return X.push(U,E),this},this.removeHandler=function(U){let E=X.indexOf(U);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(U){for(let E=0,G=X.length;E<G;E+=2){let N=X[E],F=X[E+1];if(N.global)N.lastIndex=0;if(N.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var _W=new h4;class j2{constructor(J){if(this.manager=J!==void 0?J:_W,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let W=this;return new Promise(function($,Z){W.load(J,$,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}j2.DEFAULT_MATERIAL_NAME="__DEFAULT";var P2={};class zW extends Error{constructor(J,Q){super(J);this.response=Q}}class e8 extends j2{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=W2.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(P2[J]!==void 0){P2[J].push({onLoad:Q,onProgress:W,onError:$});return}P2[J]=[],P2[J].push({onLoad:Q,onProgress:W,onError:$});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)C0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=P2[J],E=X.body.getReader(),G=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),N=G?parseInt(G):0,F=N!==0,q=0,M=new ReadableStream({start(O){R();function R(){E.read().then(({done:D,value:C})=>{if(D)O.close();else{q+=C.byteLength;let V=new ProgressEvent("progress",{lengthComputable:F,loaded:q,total:N});for(let _=0,I=U.length;_<I;_++){let L=U[_];if(L.onProgress)L.onProgress(V)}O.enqueue(C),R()}},(D)=>{O.error(D)})}}});return new Response(M)}else throw new zW(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let E=/charset="?([^;"\s]*)"?/i.exec(H),G=E&&E[1]?E[1].toLowerCase():void 0,N=new TextDecoder(G);return X.arrayBuffer().then((F)=>N.decode(F))}}}).then((X)=>{W2.add(`file:${J}`,X);let U=P2[J];delete P2[J];for(let E=0,G=U.length;E<G;E++){let N=U[E];if(N.onLoad)N.onLoad(X)}}).catch((X)=>{let U=P2[J];if(U===void 0)throw this.manager.itemError(J),X;delete P2[J];for(let E=0,G=U.length;E<G;E++){let N=U[E];if(N.onError)N.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var u7=new WeakMap;class f4 extends j2{constructor(J){super(J)}load(J,Q,W,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W2.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let E=u7.get(K);if(E===void 0)E=[],u7.set(K,E);E.push({onLoad:Q,onError:$})}return K}let H=i7("img");function Y(){if(U(),Q)Q(this);let E=u7.get(this)||[];for(let G=0;G<E.length;G++){let N=E[G];if(N.onLoad)N.onLoad(this)}u7.delete(this),Z.manager.itemEnd(J)}function X(E){if(U(),$)$(E);W2.remove(`image:${J}`);let G=u7.get(this)||[];for(let N=0;N<G.length;N++){let F=G[N];if(F.onError)F.onError(E)}u7.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return W2.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class L9 extends j2{constructor(J){super(J)}load(J,Q,W,$){let Z=new z6,K=new f4(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},W,$),Z}}class G8 extends R6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new I0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class M9 extends G8{constructor(J,Q,W){super(J,W);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(R6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var F3=new T0,MQ=new v,VQ=new v;class J1{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new v0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new T0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new F7,this._frameExtents=new v0(1,1),this._viewportCount=1,this._viewports=[new G6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;MQ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(MQ),VQ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(VQ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,W,$){F3.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(F3,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=$?$.z/Z.x:1,H=$?$.w/Z.y:1,Y=$?$.x/Z.x:0,X=$?$.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(F3)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var m1=new v,d1=new t0,J2=new v;class V9 extends R6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new T0,this.projectionMatrix=new T0,this.projectionMatrixInverse=new T0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(m1,d1,J2),J2.x===1&&J2.y===1&&J2.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(m1,d1,J2.set(1,1,1)).invert()}updateWorldMatrix(J,Q,W=!1){if(super.updateWorldMatrix(J,Q,W),this.matrixWorld.decompose(m1,d1,J2),J2.x===1&&J2.y===1&&J2.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(m1,d1,J2.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var l2=new v,DQ=new v0,BQ=new v0;class p6 extends V9{constructor(J=50,Q=1,W=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=W,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=N7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(x8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return N7*2*Math.atan(Math.tan(x8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,W){l2.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(l2.x,l2.y).multiplyScalar(-J/l2.z),l2.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),W.set(l2.x,l2.y).multiplyScalar(-J/l2.z)}getViewSize(J,Q){return this.getViewBounds(J,DQ,BQ),Q.subVectors(BQ,DQ)}setViewOffset(J,Q,W,$,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(x8*0.5*this.fov)/this.zoom,W=2*Q,$=this.aspect*W,Z=-0.5*$,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*$/Y,Q-=K.offsetY*W/X,$*=K.width/Y,W*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+$,Q,Q-W,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class CW extends J1{constructor(){super(new p6(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,W=N7*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if(W!==Q.fov||$!==Q.aspect||Z!==Q.far)Q.fov=W,Q.aspect=$,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class D9 extends G8{constructor(J,Q,W=0,$=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(R6.DEFAULT_UP),this.updateMatrix(),this.target=new R6,this.distance=W,this.angle=$,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new CW}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class PW extends J1{constructor(){super(new p6(90,1,0.5,500));this.isPointLightShadow=!0}}class N8 extends G8{constructor(J,Q,W=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=W,this.decay=$,this.shadow=new PW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class J7 extends V9{constructor(J=-1,Q=1,W=1,$=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=W,this.bottom=$,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,W,$,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),W=(this.right+this.left)/2,$=(this.top+this.bottom)/2,Z=W-J,K=W+J,H=$+Q,Y=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class IW extends J1{constructor(){super(new J7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class z7 extends G8{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R6.DEFAULT_UP),this.updateMatrix(),this.target=new R6,this.shadow=new IW}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class Q7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var q3=new WeakMap;class B9 extends j2{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")C0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")C0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W2.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(q3.has(K)===!0){if($)$(q3.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(W2.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if($)$(X);q3.set(Y,X),W2.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});W2.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var c7=-90,n7=1;class Q1 extends R6{constructor(J,Q,W){super();this.type="CubeCamera",this.renderTarget=W,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new p6(c7,n7,J,Q);$.layers=this.layers,this.add($);let Z=new p6(c7,n7,J,Q);Z.layers=this.layers,this.add(Z);let K=new p6(c7,n7,J,Q);K.layers=this.layers,this.add(K);let H=new p6(c7,n7,J,Q);H.layers=this.layers,this.add(H);let Y=new p6(c7,n7,J,Q);Y.layers=this.layers,this.add(Y);let X=new p6(c7,n7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[W,$,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)W.up.set(0,1,0),W.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)W.up.set(0,-1,0),W.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:W,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,E=J.getRenderTarget(),G=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let q=W.texture.mipmapsAutoUpdate;W.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget(W,0,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(W,1,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(W,2,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(W,3,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(W,4,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),W.texture.mipmapsAutoUpdate=q,J.setRenderTarget(W,5,$),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(E,G,N),J.xr.enabled=F,W.texture.needsPMREMUpdate=!0}}class x4 extends p6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class b4{constructor(J,Q,W){this.binding=J,this.valueSize=W;let $,Z,K;switch(Q){case"quaternion":$=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(W*6),this._workIndex=5;break;case"string":case"bool":$=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array(W*5);break;default:$=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(W*5)}this._mixBufferRegion=$,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let W=this.buffer,$=this.valueSize,Z=J*$+$,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==$;++H)W[Z+H]=W[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion(W,Z,0,H,$)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,W=this.valueSize,$=W*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,$,0,J,W),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,W=this.buffer,$=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion(W,$,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive(W,$,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if(W[Y]!==W[Y+Q]){H.setValue(W,$);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,W=this.valueSize,$=W*this._origIndex;J.getValue(Q,$);for(let Z=W,K=$;Z!==K;++Z)Q[Z]=Q[$+Z%W];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let W=J;W<Q;W++)this.buffer[W]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let W=0;W<this.valueSize;W++)this.buffer[Q+W]=this.buffer[J+W]}_select(J,Q,W,$,Z){if($>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[W+K]}_slerp(J,Q,W,$){t0.slerpFlat(J,Q,J,Q,J,W,$)}_slerpAdditive(J,Q,W,$,Z){let K=this._workIndex*Z;t0.multiplyQuaternionsFlat(J,K,J,Q,J,W),t0.slerpFlat(J,Q,J,Q,J,K,$)}_lerp(J,Q,W,$,Z){let K=1-$;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[W+H]*$}}_lerpAdditive(J,Q,W,$,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[W+K]*$}}}var g4="\\[\\]\\.:\\/",IK=new RegExp("["+g4+"]","g"),p4="[^"+g4+"]",AK="[^"+g4.replace("\\.","")+"]",wK=/((?:WC+[\/:])*)/.source.replace("WC",p4),TK=/(WCOD+)?/.source.replace("WCOD",AK),SK=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",p4),jK=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",p4),vK=new RegExp("^"+wK+TK+SK+jK+"$"),yK=["material","materials","bones","map"];class AW{constructor(J,Q,W){let $=W||J6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let W=this._targetGroup.nCachedObjects_,$=this._bindings[W];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let W=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=W.length;$!==Z;++$)W[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].unbind()}}class J6{constructor(J,Q,W){this.path=Q,this.parsedPath=W||J6.parseTrackName(Q),this.node=J6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,W){if(!(J&&J.isAnimationObjectGroup))return new J6(J,Q,W);else return new J6.Composite(J,Q,W)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(IK,"")}static parseTrackName(J){let Q=vK.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let W={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=W.nodeName&&W.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let Z=W.nodeName.substring($+1);if(yK.indexOf(Z)!==-1)W.nodeName=W.nodeName.substring(0,$),W.objectName=Z}if(W.propertyName===null||W.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return W}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let W=J.skeleton.getBoneByName(Q);if(W!==void 0)return W}if(J.children){let W=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=W(H.children);if(Y)return Y}return null},$=W(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)J[Q++]=W[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,W=Q.objectName,$=Q.propertyName,Z=Q.propertyIndex;if(!J)J=J6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){C0("PropertyBinding: No target node found for track: "+this.path+".");return}if(W){let X=Q.objectIndex;switch(W){case"materials":if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){y0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){y0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){y0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[W]===void 0){y0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[W]}if(X!==void 0){if(J[X]===void 0){y0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[$];if(K===void 0){let X=Q.nodeName;y0("PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=$;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}J6.Composite=AW;J6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};J6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};J6.prototype.GetterByBindingType=[J6.prototype._getValue_direct,J6.prototype._getValue_array,J6.prototype._getValue_arrayElement,J6.prototype._getValue_toArray];J6.prototype.SetterByBindingTypeAndVersioning=[[J6.prototype._setValue_direct,J6.prototype._setValue_direct_setNeedsUpdate,J6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[J6.prototype._setValue_array,J6.prototype._setValue_array_setNeedsUpdate,J6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[J6.prototype._setValue_arrayElement,J6.prototype._setValue_arrayElement_setNeedsUpdate,J6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[J6.prototype._setValue_fromArray,J6.prototype._setValue_fromArray_setNeedsUpdate,J6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class l4{constructor(J,Q,W=null,$=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=W,this.blendMode=$;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,W=!1){if(J.fadeOut(Q),this.fadeIn(Q),W===!0){let $=this._clip.duration,Z=J._clip.duration,K=Z/$,H=$/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,W=!1){return J.crossFadeFrom(this,Q,W)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,W){let $=this._mixer,Z=$.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=$._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+W,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,W,$){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*W;if(Y<0||W===0)Q=0;else this._startTime=null,Q=W*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,E=Y.length;U!==E;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,E=Y.length;U!==E;++U)Y[U].evaluate(K),X[U].accumulate($,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let W=this._weightInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(this.stopFading(),$===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let W=this._timeScaleInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,W=this.loop,$=this.time+J,Z=this._loopCount,K=W===2202;if(J===0){if(Z===-1)return $;return K&&(Z&1)===1?Q-$:$}if(W===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if($>=Q)$=Q;else if($<0)$=0;else{this.time=$;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if($>=Q||$<0){let H=Math.floor($/Q);$-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;$=J>0?Q:0,this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=$,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=$;if(K&&(Z&1)===1)return Q-$}return $}_setEndings(J,Q,W){let $=this._interpolantSettings;if(W)$.endingStart=2401,$.endingEnd=2401;else{if(J)$.endingStart=this.zeroSlopeAtStart?2401:2400;else $.endingStart=2402;if(Q)$.endingEnd=this.zeroSlopeAtEnd?2401:2400;else $.endingEnd=2402}}_scheduleFading(J,Q,W){let $=this._mixer,Z=$.time,K=this._weightInterpolant;if(K===null)K=$._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=W,this}}var hK=new Float32Array(1);class k9 extends K2{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let W=J._localRoot||this._root,$=J._clip.tracks,Z=$.length,K=J._propertyBindings,H=J._interpolants,Y=W.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let E=0;E!==Z;++E){let G=$[E],N=G.name,F=U[N];if(F!==void 0)++F.referenceCount,K[E]=F;else{if(F=K[E],F!==void 0){if(F._cacheIndex===null)++F.referenceCount,this._addInactiveBinding(F,Y,N);continue}let q=Q&&Q._propertyBindings[E].binding.parsedPath;F=new b4(J6.create(W,N,q),G.ValueTypeName,G.getValueSize()),++F.referenceCount,this._addInactiveBinding(F,Y,N),K[E]=F}H[E].resultBuffer=F.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let W=(J._localRoot||this._root).uuid,$=J._clip.uuid,Z=this._actionsByClip[$];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,$,W)}let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,W){let $=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=$.length,$.push(J),K.actionByRoot[W]=J}_removeInactiveAction(J){let Q=this._actions,W=Q[Q.length-1],$=J._cacheIndex;W._cacheIndex=$,Q[$]=W,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let E=H.actionByRoot,G=(J._localRoot||this._root).uuid;if(delete E[G],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,W=J._cacheIndex,$=this._nActiveActions++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackAction(J){let Q=this._actions,W=J._cacheIndex,$=--this._nActiveActions,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_addInactiveBinding(J,Q,W){let $=this._bindingsByRootAndName,Z=this._bindings,K=$[Q];if(K===void 0)K={},$[Q]=K;K[W]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,W=J.binding,$=W.rootNode.uuid,Z=W.path,K=this._bindingsByRootAndName,H=K[$],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[$]}_lendBinding(J){let Q=this._bindings,W=J._cacheIndex,$=this._nActiveBindings++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackBinding(J){let Q=this._bindings,W=J._cacheIndex,$=--this._nActiveBindings,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,W=J[Q];if(W===void 0)W=new O9(new Float32Array(2),new Float32Array(2),1,hK),W.__cacheIndex=Q,J[Q]=W;return W}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,W=J.__cacheIndex,$=--this._nActiveControlInterpolants,Z=Q[$];J.__cacheIndex=$,Q[$]=J,Z.__cacheIndex=W,Q[W]=Z}clipAction(J,Q,W){let $=Q||this._root,Z=$.uuid,K=typeof J==="string"?a7.findByName($,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if(W===void 0)if(K!==null)W=K.blendMode;else W=2500;if(Y!==void 0){let E=Y.actionByRoot[Z];if(E!==void 0&&E.blendMode===W)return E;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new l4(this,K,Q,W);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let W=Q||this._root,$=W.uuid,Z=typeof J==="string"?a7.findByName(W,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[$]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let W=Q-1;W>=0;--W)J[W].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,W=this._nActiveActions,$=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==W;++X)Q[X]._update($,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,W=J.uuid,$=this._actionsByClip,Z=$[W];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,E=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,E._cacheIndex=U,Q[U]=E,Q.pop(),this._removeInactiveBindingsForAction(X)}delete $[W]}}uncacheRoot(J){let Q=J.uuid,W=this._actionsByClip;for(let K in W){let H=W[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let $=this._bindingsByRootAndName,Z=$[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let W=this.existingAction(J,Q);if(W!==null)this._deactivateAction(W),this._removeInactiveAction(W)}}class wW{static{this.prototype.isMatrix2=!0}constructor(J,Q,W,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,W,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let W=0;W<4;W++)this.elements[W]=J[W+Q];return this}set(J,Q,W,$){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=W,Z[3]=$,this}}function m4(J,Q,W,$){let Z=fK($);switch(W){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${W} format.`)}function fK(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)C0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function rW(){let J=null,Q=!1,W=null,$=null;function Z(K,H){$=J.requestAnimationFrame(Z),W(K,H)}return{start:function(){if(Q===!0)return;if(W===null)return;if(J===null)return;$=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(K){W=K},setContext:function(K){J=K}}}function bK(J){let Q=new WeakMap;function W(Y,X){let{array:U,usage:E}=Y,G=U.byteLength,N=J.createBuffer();J.bindBuffer(X,N),J.bufferData(X,U,E),Y.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:N,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:G}}function $(Y,X,U){let{array:E,updateRanges:G}=X;if(J.bindBuffer(U,Y),G.length===0)J.bufferSubData(U,0,E);else{G.sort((F,q)=>F.start-q.start);let N=0;for(let F=1;F<G.length;F++){let q=G[N],M=G[F];if(M.start<=q.start+q.count+1)q.count=Math.max(q.count,M.start+M.count-q.start);else++N,G[N]=M}G.length=N+1;for(let F=0,q=G.length;F<q;F++){let M=G[F];J.bufferSubData(U,M.start*E.BYTES_PER_ELEMENT,E,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let E=Q.get(Y);if(!E||E.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,W(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var gK=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pK=`#ifdef USE_ALPHAHASH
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
#endif`,lK=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mK=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dK=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uK=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cK=`#ifdef USE_AOMAP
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
#endif`,nK=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sK=`#ifdef USE_BATCHING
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
#endif`,iK=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oK=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aK=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rK=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tK=`#ifdef USE_IRIDESCENCE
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
#endif`,eK=`#ifdef USE_BUMPMAP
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
#endif`,JH=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WH=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$H=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,KH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,YH=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XH=`#define PI 3.141592653589793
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
} // validated`,UH=`vec3 transformedNormal = objectNormal;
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
#endif`,EH=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GH=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NH=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FH=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qH="gl_FragColor = linearToOutputTexel( gl_FragColor );",OH=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RH=`#ifdef USE_ENVMAP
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
#endif`,LH=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,MH=`#ifdef USE_ENVMAP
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
#endif`,VH=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DH=`#ifdef USE_ENVMAP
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
#endif`,BH=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kH=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_H=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zH=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CH=`#ifdef USE_GRADIENTMAP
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
}`,PH=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IH=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wH=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,TH=`#ifdef USE_ENVMAP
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
#endif`,SH=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vH=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yH=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hH=`PhysicalMaterial material;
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
#endif`,fH=`uniform sampler2D dfgLUT;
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
}`,xH=`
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
#endif`,bH=`#if defined( RE_IndirectDiffuse )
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
#endif`,gH=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pH=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mH=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uH=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cH=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nH=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sH=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iH=`#if defined( USE_POINTS_UV )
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
#endif`,oH=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aH=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rH=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tH=`#if defined( USE_MORPHCOLORS )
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
#endif`,eH=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JY=`#ifdef USE_MORPHTARGETS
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
#endif`,QY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$Y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YY=`#ifdef USE_NORMALMAP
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
#endif`,XY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_Y=`float getShadowMask() {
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
}`,zY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CY=`#ifdef USE_SKINNING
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
#endif`,PY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IY=`#ifdef USE_SKINNING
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
#endif`,AY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jY=`#ifdef USE_TRANSMISSION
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
#endif`,vY=`#ifdef USE_TRANSMISSION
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
#endif`,yY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gY=`uniform sampler2D t2D;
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
}`,pY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lY=`uniform float backgroundBlurriness;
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
}`,mY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uY=`#include <common>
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
}`,cY=`#if DEPTH_PACKING == 3200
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
}`,nY=`#define DISTANCE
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
}`,sY=`#define DISTANCE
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
}`,iY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aY=`uniform float scale;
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
}`,rY=`uniform vec3 diffuse;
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
}`,tY=`#include <common>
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
}`,eY=`uniform vec3 diffuse;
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
}`,JX=`#define LAMBERT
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
}`,QX=`#define LAMBERT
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
}`,WX=`#define MATCAP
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
}`,$X=`#define MATCAP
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
}`,ZX=`#define NORMAL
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
}`,KX=`#define NORMAL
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
}`,HX=`#define PHONG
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
}`,YX=`#define PHONG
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
}`,XX=`#define STANDARD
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
}`,UX=`#define STANDARD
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
}`,EX=`#define TOON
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
}`,GX=`#define TOON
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
}`,NX=`uniform float size;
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
}`,FX=`uniform vec3 diffuse;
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
}`,qX=`#include <common>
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
}`,OX=`uniform vec3 color;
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
}`,RX=`uniform float rotation;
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
}`,LX=`uniform vec3 diffuse;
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
}`,l0={alphahash_fragment:gK,alphahash_pars_fragment:pK,alphamap_fragment:lK,alphamap_pars_fragment:mK,alphatest_fragment:dK,alphatest_pars_fragment:uK,aomap_fragment:cK,aomap_pars_fragment:nK,batching_pars_vertex:sK,batching_vertex:iK,begin_vertex:oK,beginnormal_vertex:aK,bsdfs:rK,iridescence_fragment:tK,bumpmap_pars_fragment:eK,clipping_planes_fragment:JH,clipping_planes_pars_fragment:QH,clipping_planes_pars_vertex:WH,clipping_planes_vertex:$H,color_fragment:ZH,color_pars_fragment:KH,color_pars_vertex:HH,color_vertex:YH,common:XH,defaultnormal_vertex:UH,displacementmap_pars_vertex:EH,displacementmap_vertex:GH,emissivemap_fragment:NH,emissivemap_pars_fragment:FH,colorspace_fragment:qH,colorspace_pars_fragment:OH,envmap_fragment:RH,envmap_common_pars_fragment:LH,envmap_pars_fragment:MH,envmap_pars_vertex:VH,envmap_physical_pars_fragment:TH,envmap_vertex:DH,fog_vertex:BH,fog_pars_vertex:kH,fog_fragment:_H,fog_pars_fragment:zH,gradientmap_pars_fragment:CH,lightmap_pars_fragment:PH,lights_lambert_fragment:IH,lights_lambert_pars_fragment:AH,lights_pars_begin:wH,lights_toon_fragment:SH,lights_toon_pars_fragment:jH,lights_phong_fragment:vH,lights_phong_pars_fragment:yH,lights_physical_fragment:hH,lights_physical_pars_fragment:fH,lights_fragment_begin:xH,lights_fragment_maps:bH,lights_fragment_end:gH,lightprobes_pars_fragment:pH,logdepthbuf_fragment:lH,logdepthbuf_pars_fragment:mH,logdepthbuf_pars_vertex:dH,logdepthbuf_vertex:uH,map_fragment:cH,map_pars_fragment:nH,map_particle_fragment:sH,map_particle_pars_fragment:iH,metalnessmap_fragment:oH,metalnessmap_pars_fragment:aH,morphinstance_vertex:rH,morphcolor_vertex:tH,morphnormal_vertex:eH,morphtarget_pars_vertex:JY,morphtarget_vertex:QY,normal_fragment_begin:WY,normal_fragment_maps:$Y,normal_pars_fragment:ZY,normal_pars_vertex:KY,normal_vertex:HY,normalmap_pars_fragment:YY,clearcoat_normal_fragment_begin:XY,clearcoat_normal_fragment_maps:UY,clearcoat_pars_fragment:EY,iridescence_pars_fragment:GY,opaque_fragment:NY,packing:FY,premultiplied_alpha_fragment:qY,project_vertex:OY,dithering_fragment:RY,dithering_pars_fragment:LY,roughnessmap_fragment:MY,roughnessmap_pars_fragment:VY,shadowmap_pars_fragment:DY,shadowmap_pars_vertex:BY,shadowmap_vertex:kY,shadowmask_pars_fragment:_Y,skinbase_vertex:zY,skinning_pars_vertex:CY,skinning_vertex:PY,skinnormal_vertex:IY,specularmap_fragment:AY,specularmap_pars_fragment:wY,tonemapping_fragment:TY,tonemapping_pars_fragment:SY,transmission_fragment:jY,transmission_pars_fragment:vY,uv_pars_fragment:yY,uv_pars_vertex:hY,uv_vertex:fY,worldpos_vertex:xY,background_vert:bY,background_frag:gY,backgroundCube_vert:pY,backgroundCube_frag:lY,cube_vert:mY,cube_frag:dY,depth_vert:uY,depth_frag:cY,distance_vert:nY,distance_frag:sY,equirect_vert:iY,equirect_frag:oY,linedashed_vert:aY,linedashed_frag:rY,meshbasic_vert:tY,meshbasic_frag:eY,meshlambert_vert:JX,meshlambert_frag:QX,meshmatcap_vert:WX,meshmatcap_frag:$X,meshnormal_vert:ZX,meshnormal_frag:KX,meshphong_vert:HX,meshphong_frag:YX,meshphysical_vert:XX,meshphysical_frag:UX,meshtoon_vert:EX,meshtoon_frag:GX,points_vert:NX,points_frag:FX,shadow_vert:qX,shadow_frag:OX,sprite_vert:RX,sprite_frag:LX},N0={common:{diffuse:{value:new I0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new h0},alphaMap:{value:null},alphaMapTransform:{value:new h0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new h0}},envmap:{envMap:{value:null},envMapRotation:{value:new h0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new h0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new h0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new h0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new h0},normalScale:{value:new v0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new h0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new h0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new h0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new h0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new I0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new h0},alphaTest:{value:0},uvTransform:{value:new h0}},sprite:{diffuse:{value:new I0(16777215)},opacity:{value:1},center:{value:new v0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new h0},alphaMap:{value:null},alphaMapTransform:{value:new h0},alphaTest:{value:0}}},G2={basic:{uniforms:Q5([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.fog]),vertexShader:l0.meshbasic_vert,fragmentShader:l0.meshbasic_frag},lambert:{uniforms:Q5([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new I0(0)},envMapIntensity:{value:1}}]),vertexShader:l0.meshlambert_vert,fragmentShader:l0.meshlambert_frag},phong:{uniforms:Q5([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new I0(0)},specular:{value:new I0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:l0.meshphong_vert,fragmentShader:l0.meshphong_frag},standard:{uniforms:Q5([N0.common,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.roughnessmap,N0.metalnessmap,N0.fog,N0.lights,{emissive:{value:new I0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:l0.meshphysical_vert,fragmentShader:l0.meshphysical_frag},toon:{uniforms:Q5([N0.common,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.gradientmap,N0.fog,N0.lights,{emissive:{value:new I0(0)}}]),vertexShader:l0.meshtoon_vert,fragmentShader:l0.meshtoon_frag},matcap:{uniforms:Q5([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,{matcap:{value:null}}]),vertexShader:l0.meshmatcap_vert,fragmentShader:l0.meshmatcap_frag},points:{uniforms:Q5([N0.points,N0.fog]),vertexShader:l0.points_vert,fragmentShader:l0.points_frag},dashed:{uniforms:Q5([N0.common,N0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:l0.linedashed_vert,fragmentShader:l0.linedashed_frag},depth:{uniforms:Q5([N0.common,N0.displacementmap]),vertexShader:l0.depth_vert,fragmentShader:l0.depth_frag},normal:{uniforms:Q5([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,{opacity:{value:1}}]),vertexShader:l0.meshnormal_vert,fragmentShader:l0.meshnormal_frag},sprite:{uniforms:Q5([N0.sprite,N0.fog]),vertexShader:l0.sprite_vert,fragmentShader:l0.sprite_frag},background:{uniforms:{uvTransform:{value:new h0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:l0.background_vert,fragmentShader:l0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new h0}},vertexShader:l0.backgroundCube_vert,fragmentShader:l0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:l0.cube_vert,fragmentShader:l0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:l0.equirect_vert,fragmentShader:l0.equirect_frag},distance:{uniforms:Q5([N0.common,N0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:l0.distance_vert,fragmentShader:l0.distance_frag},shadow:{uniforms:Q5([N0.lights,N0.fog,{color:{value:new I0(0)},opacity:{value:1}}]),vertexShader:l0.shadow_vert,fragmentShader:l0.shadow_frag}};G2.physical={uniforms:Q5([G2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new h0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new h0},clearcoatNormalScale:{value:new v0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new h0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new h0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new h0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new h0},sheen:{value:0},sheenColor:{value:new I0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new h0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new h0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new h0},transmissionSamplerSize:{value:new v0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new h0},attenuationDistance:{value:0},attenuationColor:{value:new I0(0)},specularColor:{value:new I0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new h0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new h0},anisotropyVector:{value:new v0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new h0}}]),vertexShader:l0.meshphysical_vert,fragmentShader:l0.meshphysical_frag};var _9={r:0,b:0,g:0},MX=new T0,tW=new h0;tW.set(-1,0,0,0,1,0,0,0,1);function VX(J,Q,W,$,Z,K){let H=new I0(0),Y=Z===!0?0:1,X,U,E=null,G=0,N=null;function F(D){let C=D.isScene===!0?D.background:null;if(C&&C.isTexture){let V=D.backgroundBlurriness>0;C=Q.get(C,V)}return C}function q(D){let C=!1,V=F(D);if(V===null)O(H,Y);else if(V&&V.isColor)O(V,1),C=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(_==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||C)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(D,C){let V=F(C);if(V&&V.isCubeTexture){if(U===void 0)U=new l6(new i2(1,1,1),new V5({name:"BackgroundCubeMaterial",uniforms:k7(G2.backgroundCube.uniforms),vertexShader:G2.backgroundCube.vertexShader,fragmentShader:G2.backgroundCube.fragmentShader,side:t6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(_,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(U);if(U.material.uniforms.envMap.value=V,U.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(MX.makeRotationFromEuler(C.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(tW);if(U.material.toneMapped=d0.getTransfer(V.colorSpace)!==L6,E!==V||G!==V.version||N!==J.toneMapping)U.material.needsUpdate=!0,E=V,G=V.version,N=J.toneMapping;U.layers.enableAll(),D.unshift(U,U.geometry,U.material,0,0,null)}else if(V&&V.isTexture){if(X===void 0)X=new l6(new T5(2,2),new V5({name:"BackgroundMaterial",uniforms:k7(G2.background.uniforms),vertexShader:G2.background.vertexShader,fragmentShader:G2.background.fragmentShader,side:c2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(X);if(X.material.uniforms.t2D.value=V,X.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,X.material.toneMapped=d0.getTransfer(V.colorSpace)!==L6,V.matrixAutoUpdate===!0)V.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(V.matrix),E!==V||G!==V.version||N!==J.toneMapping)X.material.needsUpdate=!0,E=V,G=V.version,N=J.toneMapping;X.layers.enableAll(),D.unshift(X,X.geometry,X.material,0,0,null)}}function O(D,C){D.getRGB(_9,I4(J)),W.buffers.color.setClear(_9.r,_9.g,_9.b,C,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(D,C=1){H.set(D),Y=C,O(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(D){Y=D,O(H,Y)},render:q,addToRenderList:M,dispose:R}}function DX(J,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},Z=N(null),K=Z,H=!1;function Y(j,g,o,A,c){let a=!1,b=G(j,A,o,g);if(K!==b)K=b,U(K.object);if(a=F(j,A,o,c),a)q(j,A,o,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,V(j,g,o,A),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function E(j){return J.deleteVertexArray(j)}function G(j,g,o,A){let c=A.wireframe===!0,a=$[g.id];if(a===void 0)a={},$[g.id]=a;let b=j.isInstancedMesh===!0?j.id:0,K0=a[b];if(K0===void 0)K0={},a[b]=K0;let u=K0[o.id];if(u===void 0)u={},K0[o.id]=u;let t=u[c];if(t===void 0)t=N(X()),u[c]=t;return t}function N(j){let g=[],o=[],A=[];for(let c=0;c<W;c++)g[c]=0,o[c]=0,A[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:o,attributeDivisors:A,object:j,attributes:{},index:null}}function F(j,g,o,A){let c=K.attributes,a=g.attributes,b=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let W0=c[u],k0=a[u];if(k0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)k0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)k0=j.instanceColor}if(W0===void 0)return!0;if(W0.attribute!==k0)return!0;if(k0&&W0.data!==k0.data)return!0;b++}if(K.attributesNum!==b)return!0;if(K.index!==A)return!0;return!1}function q(j,g,o,A){let c={},a=g.attributes,b=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let W0=a[u];if(W0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)W0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)W0=j.instanceColor}let k0={};if(k0.attribute=W0,W0&&W0.data)k0.data=W0.data;c[u]=k0,b++}K.attributes=c,K.attributesNum=b,K.index=A}function M(){let j=K.newAttributes;for(let g=0,o=j.length;g<o;g++)j[g]=0}function O(j){R(j,0)}function R(j,g){let{newAttributes:o,enabledAttributes:A,attributeDivisors:c}=K;if(o[j]=1,A[j]===0)J.enableVertexAttribArray(j),A[j]=1;if(c[j]!==g)J.vertexAttribDivisor(j,g),c[j]=g}function D(){let{newAttributes:j,enabledAttributes:g}=K;for(let o=0,A=g.length;o<A;o++)if(g[o]!==j[o])J.disableVertexAttribArray(o),g[o]=0}function C(j,g,o,A,c,a,b){if(b===!0)J.vertexAttribIPointer(j,g,o,c,a);else J.vertexAttribPointer(j,g,o,A,c,a)}function V(j,g,o,A){M();let c=A.attributes,a=o.getAttributes(),b=g.defaultAttributeValues;for(let K0 in a){let u=a[K0];if(u.location>=0){let t=c[K0];if(t===void 0){if(K0==="instanceMatrix"&&j.instanceMatrix)t=j.instanceMatrix;if(K0==="instanceColor"&&j.instanceColor)t=j.instanceColor}if(t!==void 0){let{normalized:W0,itemSize:k0}=t,i=Q.get(t);if(i===void 0)continue;let{buffer:Q0,type:D0,bytesPerElement:w0}=i,S0=D0===J.INT||D0===J.UNSIGNED_INT||t.gpuType===A3;if(t.isInterleavedBufferAttribute){let B0=t.data,H6=B0.isInterleavedBuffer===!0?B0.stride:B0.itemSize,c0=t.offset;if(B0.isInstancedInterleavedBuffer||B0.isInstancedBufferAttribute){for(let b0=0;b0<u.locationSize;b0++)R(u.location+b0,B0.meshPerAttribute);if(j.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=B0.meshPerAttribute*B0.count}else for(let b0=0;b0<u.locationSize;b0++)O(u.location+b0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let b0=0;b0<u.locationSize;b0++)C(u.location+b0,k0/u.locationSize,D0,W0,H6*w0,(c0+k0/u.locationSize*b0)*w0,S0)}else{if(t.isInstancedBufferAttribute){for(let B0=0;B0<u.locationSize;B0++)R(u.location+B0,t.meshPerAttribute);if(j.isInstancedMesh!==!0&&A._maxInstanceCount===void 0)A._maxInstanceCount=t.meshPerAttribute*t.count}else for(let B0=0;B0<u.locationSize;B0++)O(u.location+B0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let B0=0;B0<u.locationSize;B0++)C(u.location+B0,k0/u.locationSize,D0,W0,k0*w0,k0/u.locationSize*B0*w0,S0)}}else if(b!==void 0){let W0=b[K0];if(W0!==void 0)switch(W0.length){case 2:J.vertexAttrib2fv(u.location,W0);break;case 3:J.vertexAttrib3fv(u.location,W0);break;case 4:J.vertexAttrib4fv(u.location,W0);break;default:J.vertexAttrib1fv(u.location,W0)}}}}D()}function _(){T();for(let j in $){let g=$[j];for(let o in g){let A=g[o];for(let c in A){let a=A[c];for(let b in a)E(a[b].object),delete a[b];delete A[c]}}delete $[j]}}function I(j){if($[j.id]===void 0)return;let g=$[j.id];for(let o in g){let A=g[o];for(let c in A){let a=A[c];for(let b in a)E(a[b].object),delete a[b];delete A[c]}}delete $[j.id]}function L(j){for(let g in $){let o=$[g];for(let A in o){let c=o[A];if(c[j.id]===void 0)continue;let a=c[j.id];for(let b in a)E(a[b].object),delete a[b];delete c[j.id]}}}function z(j){for(let g in $){let o=$[g],A=j.isInstancedMesh===!0?j.id:0,c=o[A];if(c===void 0)continue;for(let a in c){let b=c[a];for(let K0 in b)E(b[K0].object),delete b[K0];delete c[a]}if(delete o[A],Object.keys(o).length===0)delete $[g]}}function T(){if(p(),H=!0,K===Z)return;K=Z,U(K.object)}function p(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:p,dispose:_,releaseStatesOfGeometry:I,releaseStatesOfObject:z,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:O,disableUnusedAttributes:D}}function BX(J,Q,W){let $;function Z(X){$=X}function K(X,U){J.drawArrays($,X,U),W.update(U,$,1)}function H(X,U,E){if(E===0)return;J.drawArraysInstanced($,X,U,E),W.update(U,$,E)}function Y(X,U,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,X,0,U,0,E);let N=0;for(let F=0;F<E;F++)N+=U[F];W.update(N,$,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function kX(J,Q,W,$){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(L){if(L!==T2&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let z=L===b5&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==P5&&L!==w2&&!z&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=W.precision!==void 0?W.precision:"highp",E=X(U);if(E!==U)C0("WebGLRenderer:",U,"not supported, using",E,"instead."),U=E;let G=W.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=W.logarithmicDepthBuffer===!0&&G===!1;if(W.reversedDepthBuffer===!0&&G===!1)C0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(W.logarithmicDepthBuffer===!0&&G===!0)C0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),q=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),D=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),I=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:G,maxTextures:F,maxVertexTextures:q,maxTextureSize:M,maxCubemapSize:O,maxAttributes:R,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:V,maxSamples:_,samples:I}}function _X(J){let Q=this,W=null,$=0,Z=!1,K=!1,H=new Q2,Y=new h0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(G,N){let F=G.length!==0||N||$!==0||Z;return Z=N,$=G.length,F},this.beginShadows=function(){K=!0,E(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(G,N){W=E(G,N,0)},this.setState=function(G,N,F){let{clippingPlanes:q,clipIntersection:M,clipShadows:O}=G,R=J.get(G);if(!Z||q===null||q.length===0||K&&!O)if(K)E(null);else U();else{let D=K?0:$,C=D*4,V=R.clippingState||null;X.value=V,V=E(q,N,C,F);for(let _=0;_!==C;++_)V[_]=W[_];R.clippingState=V,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=D}};function U(){if(X.value!==W)X.value=W,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function E(G,N,F,q){let M=G!==null?G.length:0,O=null;if(M!==0){if(O=X.value,q!==!0||O===null){let R=F+M*4,D=N.matrixWorldInverse;if(Y.getNormalMatrix(D),O===null||O.length<R)O=new Float32Array(R);for(let C=0,V=F;C!==M;++C,V+=4)H.copy(G[C]).applyMatrix4(D,Y),H.normal.toArray(O,V),O[V+3]=H.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,O}}class P9 extends O5{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let W={width:J,height:J,depth:1},$=[W,W,W,W,W,W];this.texture=new N9($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let W={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new i2(5,5,5),Z=new V5({name:"CubemapFromEquirect",uniforms:k7(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,side:t6,blending:O7});Z.uniforms.tEquirect.value=Q;let K=new l6($,Z),H=Q.minFilter;if(Q.minFilter===o5)Q.minFilter=J5;return new Q1(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,W=!0,$=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,W,$);J.setRenderTarget(Z)}}var TW=256,zX=3,CX=20,eW=256,J$=16,PX=3,IX=new v,AX=new I0;class C9{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Q1(1,10,null),this._boxMesh=new l6(new i2(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,W=0.1,$=100,Z={}){let{size:K=256,position:H=IX}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:G,autoClearDepth:N,autoClearStencil:F}=Y,q=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,q===null)J.background=Y.getClearColor(AX);let M=new Q1(W,$,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=E,Y.autoClearColor=G,Y.autoClearDepth=N,Y.autoClearStencil=F,J.background=q,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=vW(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=jW(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(TW,B4(J))}_fromTexture(J,Q){if(J.mapping===l8||J.mapping===e7)this._setSize(J.image.length===0?TW:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let W=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(W),W}_allocateTarget(){let J=this._cubeSize,Q=SW(J,!1,!1),W=Math.log2(J)-zX;for(let $=0;$<=W;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,W=this._sourceTarget;if(W===null||W.width!==Q||J&&W.depthBuffer===!1){if(W!==null)W.dispose();this._sourceTarget=SW(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,W){let $=this._boxMesh,Z=this._cubeCamera;$.material=W,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===l8||J.mapping===e7){if(this._cubemapMaterial===null)this._cubemapMaterial=vW();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=jW();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=wX(),this._integrationMaterial=TX();let Q=this._cubeSize,W=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/J$);for(let K=0;K<=W;K++){let H=C9.lodToRoughness(K,W);if(K>W-PX)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(eW*Math.pow(H,4)))+0.5:0;$.roughness.value=H,$.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=SX();let W=this._blurMaterial,$=W.uniforms,Z=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=Z.texture,this._renderCube(J,0,W),$.envMap.value=J.texture,this._renderCube(Z,0,W)}}function SW(J,Q,W){return new P9(J,{minFilter:o5,generateMipmaps:Q,type:b5,colorSpace:A5,depthBuffer:W})}function K1(J,Q,W){return new V5({name:J,uniforms:Q,vertexShader:l0.cube_vert,fragmentShader:W,side:t6,blending:O7,depthTest:!1,depthWrite:!1})}function wX(){return K1("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eW}u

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
	`)}function TX(){return K1("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J$}},`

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
	`)}function SX(){return K1("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CX}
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
	`)}function jW(){return K1("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vW(){return K1("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jX(J){let Q=new WeakMap,W=new WeakMap,$=null;function Z(N,F=!1){if(N===null||N===void 0)return null;if(F)return H(N);return K(N)}function K(N){if(N&&N.isTexture){let F=N.mapping;if(F===J8||F===n1)if(Q.has(N)){let q=Q.get(N).texture;return Y(q,N.mapping)}else{let q=N.image;if(q&&q.height>0){let M=new P9(q.height);return M.fromEquirectangularTexture(J,N),Q.set(N,M),N.addEventListener("dispose",U),Y(M.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let F=N.mapping,q=F===J8||F===n1,M=F===l8||F===e7;if(q||M){let O=W.get(N),R=O!==void 0?O.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==R){if($===null)$=new C9(J);return O=q?$.fromEquirectangular(N,O):$.fromCubemap(N,O),O.texture.pmremVersion=N.pmremVersion,W.set(N,O),O.texture}else if(O!==void 0)return O.texture;else{let D=N.image;if(q&&D&&D.height>0||M&&D&&X(D)){if($===null)$=new C9(J);return O=q?$.fromEquirectangular(N):$.fromCubemap(N),O.texture.pmremVersion=N.pmremVersion,W.set(N,O),N.addEventListener("dispose",E),O.texture}else return null}}}return N}function Y(N,F){if(F===J8)N.mapping=l8;else if(F===n1)N.mapping=e7;return N}function X(N){let F=0,q=6;for(let M=0;M<q;M++)if(N[M]!==void 0)F++;return F===q}function U(N){let F=N.target;F.removeEventListener("dispose",U);let q=Q.get(F);if(q!==void 0)Q.delete(F),q.dispose()}function E(N){let F=N.target;F.removeEventListener("dispose",E);let q=W.get(F);if(q!==void 0)W.delete(F),q.dispose()}function G(){if(Q=new WeakMap,W=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:G}}function vX(J){let Q={};function W($){if(Q[$]!==void 0)return Q[$];let Z=J.getExtension($);return Q[$]=Z,Z}return{has:function($){return W($)!==null},init:function(){W("EXT_color_buffer_float"),W("WEBGL_clip_cull_distance"),W("OES_texture_float_linear"),W("EXT_color_buffer_half_float"),W("WEBGL_multisampled_render_to_texture"),W("WEBGL_render_shared_exponent")},get:function($){let Z=W($);if(Z===null)G7("WebGLRenderer: "+$+" extension not supported.");return Z}}}function yX(J,Q,W,$){let Z={},K=new WeakMap,H=new FinalizationRegistry((q)=>delete Z[q]);function Y(q){X(q.target)}function X(q){if(q.index!==null)Q.remove(q.index);for(let O in q.attributes)Q.remove(q.attributes[O]);q.removeEventListener("dispose",Y),delete Z[q.id],H.unregister(q);let M=K.get(q);if(M)Q.remove(M),K.delete(q);if($.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;W.memory.geometries--}function U(q,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),W.memory.geometries++,M}function E(q){let M=q.attributes;for(let O in M)Q.update(M[O],J.ARRAY_BUFFER)}function G(q){let M=q.index,O=q.attributes.position,R=0;if(O===void 0)return;let D=M!==null?M.array.length:O.array.length/3-1,V=new(O.count>=65535?H9:K9)(Math.ceil(D/3)*6,1),_=V.array;if(M!==null){let L=M.array;R=M.version;for(let z=0,T=0;z<D;z+=3){let p=L[z+0],j=L[z+1],g=L[z+2];_[T++]=p,_[T++]=j,_[T++]=j,_[T++]=g,_[T++]=g,_[T++]=p}}else{R=O.version;for(let L=0,z=0;L<D;L+=3){let T=L+0,p=L+1,j=L+2;_[z++]=T,_[z++]=p,_[z++]=p,_[z++]=j,_[z++]=j,_[z++]=T}}V.version=R;let I=K.get(q);if(I)Q.remove(I);K.set(q,V)}function N(q){let M=K.get(q);if(M){let O=q.index;if(O!==null){if(M.version<O.version)G(q)}}else G(q);return K.get(q)}function F(){for(let q in Z){let M=Z[q].deref();if(M!==void 0)X(M)}}return{get:U,update:E,getWireframeAttribute:N,dispose:F}}function hX(J,Q,W){let $;function Z(G){$=G}let K,H;function Y(G){K=G.type,H=G.bytesPerElement}function X(G,N){J.drawElements($,N,K,G*H),W.update(N,$,1)}function U(G,N,F){if(F===0)return;J.drawElementsInstanced($,N,K,G*H,F),W.update(N,$,F)}function E(G,N,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,N,0,K,G,0,F);let M=0;for(let O=0;O<F;O++)M+=N[O];W.update(M,$,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=E}function fX(J){let Q={geometries:0,textures:0},W={frame:0,calls:0,triangles:0,points:0,lines:0};function $(K,H,Y){switch(W.calls++,H){case J.TRIANGLES:W.triangles+=Y*(K/3);break;case J.LINES:W.lines+=Y*(K/2);break;case J.LINE_STRIP:W.lines+=Y*(K-1);break;case J.LINE_LOOP:W.lines+=Y*K;break;case J.POINTS:W.points+=Y*K;break;default:y0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){W.calls=0,W.triangles=0,W.points=0,W.lines=0}return{memory:Q,render:W,programs:null,autoReset:!0,reset:Z,update:$}}function xX(J,Q,W){let $=new WeakMap,Z=new G6;function K(H,Y,X){let U=H.morphTargetInfluences,E=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,G=E!==void 0?E.length:0,N=$.get(Y);if(N===void 0||N.count!==G){let T=function(){L.dispose(),$.delete(Y),Y.removeEventListener("dispose",T)};if(N!==void 0)N.texture.dispose();let F=Y.morphAttributes.position!==void 0,q=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],D=Y.morphAttributes.color||[],C=0;if(F===!0)C=1;if(q===!0)C=2;if(M===!0)C=3;let V=Y.attributes.position.count*C,_=1;if(V>Q.maxTextureSize)_=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let I=new Float32Array(V*_*4*G),L=new $9(I,V,_,G);L.type=w2,L.needsUpdate=!0;let z=C*4;for(let p=0;p<G;p++){let j=O[p],g=R[p],o=D[p],A=V*_*4*p;for(let c=0;c<j.count;c++){let a=c*z;if(F===!0)Z.fromBufferAttribute(j,c),I[A+a+0]=Z.x,I[A+a+1]=Z.y,I[A+a+2]=Z.z,I[A+a+3]=0;if(q===!0)Z.fromBufferAttribute(g,c),I[A+a+4]=Z.x,I[A+a+5]=Z.y,I[A+a+6]=Z.z,I[A+a+7]=0;if(M===!0)Z.fromBufferAttribute(o,c),I[A+a+8]=Z.x,I[A+a+9]=Z.y,I[A+a+10]=Z.z,I[A+a+11]=o.itemSize===4?Z.w:1}}N={count:G,texture:L,size:new v0(V,_)},$.set(Y,N),Y.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,W);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let q=Y.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",q),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",N.texture,W),X.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:K}}function bX(J,Q,W,$,Z){let K=new WeakMap;function H(U){let E=Z.render.frame,G=U.geometry,N=Q.get(U,G);if(K.get(N)!==E)Q.update(N),K.set(N,E);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==E){if(W.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)W.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,E)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==E)F.update(),K.set(F,E)}return N}function Y(){K=new WeakMap}function X(U){let E=U.target;if(E.removeEventListener("dispose",X),$.releaseStatesOfObject(E),W.remove(E.instanceMatrix),E.instanceColor!==null)W.remove(E.instanceColor)}return{update:H,dispose:Y}}var gX={[D3]:"LINEAR_TONE_MAPPING",[B3]:"REINHARD_TONE_MAPPING",[k3]:"CINEON_TONE_MAPPING",[_3]:"ACES_FILMIC_TONE_MAPPING",[C3]:"AGX_TONE_MAPPING",[P3]:"NEUTRAL_TONE_MAPPING",[z3]:"CUSTOM_TONE_MAPPING"};function pX(J,Q,W,$,Z,K){let H=new O5(Q,W,{type:J,depthBuffer:Z,stencilBuffer:K,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,E=new C6;E.setAttribute("position",new B6([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new B6([0,2,0,0,2,0],2));let G=new A4({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new l6(E,G),F=new J7(-1,1,1,-1,0,1),q=null,M=null,O=!1,R,D=null,C=[],V=!1;this.setSize=function(_,I){if(H.setSize(_,I),Y!==null)Y.setSize(_,I);if(X!==null)X.setSize(_,I);for(let L=0;L<C.length;L++){let z=C[L];if(z.setSize)z.setSize(_,I)}},this.setEffects=function(_){C=_,V=C.length>0&&C[0].isRenderPass===!0;let{width:I,height:L}=H;if(C.length>0&&Y===null)Y=new O5(I,L,{type:b5,depthBuffer:!1,stencilBuffer:!1}),X=new O5(I,L,{type:b5,depthBuffer:!1,stencilBuffer:!1});let z=Z===!0&&C.some((T)=>T.needsDepthTexture===!0);if(z!==(H.depthTexture!==null)){if(z===!0&&U===null){if(U=new X2(I,L),K===!0)U.format=s2,U.type=L7}H.dispose(),H.depthTexture=z?U:null,H.resolveDepthBuffer=z,H.storeMultisampledDepthBuffer=z}for(let T=0;T<C.length;T++){let p=C[T];if(p.setSize)p.setSize(I,L);if(z&&p.needsDepthTexture===!0&&p.setDepthTexture)p.setDepthTexture(U)}},this.begin=function(_,I){if(O)return!1;if(_.toneMapping===$2&&C.length===0)return!1;if(D=I,I!==null){let{width:L,height:z}=I;if(H.width!==L||H.height!==z)this.setSize(L,z)}if(V===!1)_.setRenderTarget(H);return R=_.toneMapping,_.toneMapping=$2,!0},this.hasRenderPass=function(){return V},this.end=function(_,I){_.toneMapping=R,O=!0;let L=H,z=Y;for(let T=0;T<C.length;T++){let p=C[T];if(p.enabled===!1)continue;if(p.render(_,z,L,I),p.needsSwap!==!1)L=z,z=z===Y?X:Y}if(q!==_.outputColorSpace||M!==_.toneMapping){if(q=_.outputColorSpace,M=_.toneMapping,G.defines={},d0.getTransfer(q)===L6)G.defines.SRGB_TRANSFER="";let T=gX[M];if(T)G.defines[T]="";G.needsUpdate=!0}G.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(D),_.render(N,F),D=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();E.dispose(),G.dispose()}}var Q$=new z6,W$=new X2(1,1),$$=new F9(1),Z$=new $9,K$=new P4,H$=new N9,yW=[],hW=[],fW=new Float32Array(16),xW=new Float32Array(9),bW=new Float32Array(4);function F8(J,Q,W){let $=J[0];if($<=0||$>0)return J;let Z=Q*W,K=yW[Z];if(K===void 0)K=new Float32Array(Z),yW[Z]=K;if(Q!==0){$.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=W,J[H].toArray(K,Y)}return K}function v6(J,Q){if(J.length!==Q.length)return!1;for(let W=0,$=J.length;W<$;W++)if(J[W]!==Q[W])return!1;return!0}function y6(J,Q){for(let W=0,$=Q.length;W<$;W++)J[W]=Q[W]}function I9(J,Q){let W=hW[Q];if(W===void 0)W=new Int32Array(Q),hW[Q]=W;for(let $=0;$!==Q;++$)W[$]=J.allocateTextureUnit();return W}function lX(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1f(this.addr,Q),W[0]=Q}function mX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v6(W,Q))return;J.uniform2fv(this.addr,Q),y6(W,Q)}}function dX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else if(Q.r!==void 0){if(W[0]!==Q.r||W[1]!==Q.g||W[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),W[0]=Q.r,W[1]=Q.g,W[2]=Q.b}else{if(v6(W,Q))return;J.uniform3fv(this.addr,Q),y6(W,Q)}}function uX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v6(W,Q))return;J.uniform4fv(this.addr,Q),y6(W,Q)}}function cX(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v6(W,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),y6(W,Q)}else{if(v6(W,$))return;bW.set($),J.uniformMatrix2fv(this.addr,!1,bW),y6(W,$)}}function nX(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v6(W,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),y6(W,Q)}else{if(v6(W,$))return;xW.set($),J.uniformMatrix3fv(this.addr,!1,xW),y6(W,$)}}function sX(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v6(W,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),y6(W,Q)}else{if(v6(W,$))return;fW.set($),J.uniformMatrix4fv(this.addr,!1,fW),y6(W,$)}}function iX(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1i(this.addr,Q),W[0]=Q}function oX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v6(W,Q))return;J.uniform2iv(this.addr,Q),y6(W,Q)}}function aX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(v6(W,Q))return;J.uniform3iv(this.addr,Q),y6(W,Q)}}function rX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v6(W,Q))return;J.uniform4iv(this.addr,Q),y6(W,Q)}}function tX(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1ui(this.addr,Q),W[0]=Q}function eX(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v6(W,Q))return;J.uniform2uiv(this.addr,Q),y6(W,Q)}}function JU(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(v6(W,Q))return;J.uniform3uiv(this.addr,Q),y6(W,Q)}}function QU(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v6(W,Q))return;J.uniform4uiv(this.addr,Q),y6(W,Q)}}function A9(J){if(J.version===0)J.compareFunction=R4,J.needsUpdate=!0;return J}function WU(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=A9(W$);else K=Q$;W.setTexture2D(Q||K,Z)}function $U(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture3D(Q||K$,Z)}function ZU(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=A9($$);else K=H$;W.setTextureCube(Q||K,Z)}function KU(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture2DArray(Q||Z$,Z)}function HU(J){switch(J){case 5126:return lX;case 35664:return mX;case 35665:return dX;case 35666:return uX;case 35674:return cX;case 35675:return nX;case 35676:return sX;case 5124:case 35670:return iX;case 35667:case 35671:return oX;case 35668:case 35672:return aX;case 35669:case 35673:return rX;case 5125:return tX;case 36294:return eX;case 36295:return JU;case 36296:return QU;case 35678:case 36198:case 36298:case 36306:case 35682:return WU;case 35679:case 36299:case 36307:return $U;case 35680:case 36300:case 36308:case 36293:return ZU;case 36289:case 36303:case 36311:case 36292:return KU}}function YU(J,Q){J.uniform1fv(this.addr,Q)}function XU(J,Q){let W=F8(Q,this.size,2);J.uniform2fv(this.addr,W)}function UU(J,Q){let W=F8(Q,this.size,3);J.uniform3fv(this.addr,W)}function EU(J,Q){let W=F8(Q,this.size,4);J.uniform4fv(this.addr,W)}function GU(J,Q){let W=F8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,W)}function NU(J,Q){let W=F8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,W)}function FU(J,Q){let W=F8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,W)}function qU(J,Q){J.uniform1iv(this.addr,Q)}function OU(J,Q){J.uniform2iv(this.addr,Q)}function RU(J,Q){J.uniform3iv(this.addr,Q)}function LU(J,Q){J.uniform4iv(this.addr,Q)}function MU(J,Q){J.uniform1uiv(this.addr,Q)}function VU(J,Q){J.uniform2uiv(this.addr,Q)}function DU(J,Q){J.uniform3uiv(this.addr,Q)}function BU(J,Q){J.uniform4uiv(this.addr,Q)}function kU(J,Q,W){let $=this.cache,Z=Q.length,K=I9(W,Z);if(!v6($,K))J.uniform1iv(this.addr,K),y6($,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=A9(W$);else H=Q$;for(let Y=0;Y!==Z;++Y)W.setTexture2D(Q[Y]||H,K[Y])}function _U(J,Q,W){let $=this.cache,Z=Q.length,K=I9(W,Z);if(!v6($,K))J.uniform1iv(this.addr,K),y6($,K);for(let H=0;H!==Z;++H)W.setTexture3D(Q[H]||K$,K[H])}function zU(J,Q,W){let $=this.cache,Z=Q.length,K=I9(W,Z);if(!v6($,K))J.uniform1iv(this.addr,K),y6($,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=A9($$);else H=H$;for(let Y=0;Y!==Z;++Y)W.setTextureCube(Q[Y]||H,K[Y])}function CU(J,Q,W){let $=this.cache,Z=Q.length,K=I9(W,Z);if(!v6($,K))J.uniform1iv(this.addr,K),y6($,K);for(let H=0;H!==Z;++H)W.setTexture2DArray(Q[H]||Z$,K[H])}function PU(J){switch(J){case 5126:return YU;case 35664:return XU;case 35665:return UU;case 35666:return EU;case 35674:return GU;case 35675:return NU;case 35676:return FU;case 5124:case 35670:return qU;case 35667:case 35671:return OU;case 35668:case 35672:return RU;case 35669:case 35673:return LU;case 5125:return MU;case 36294:return VU;case 36295:return DU;case 36296:return BU;case 35678:case 36198:case 36298:case 36306:case 35682:return kU;case 35679:case 36299:case 36307:return _U;case 35680:case 36300:case 36308:case 36293:return zU;case 36289:case 36303:case 36311:case 36292:return CU}}class Y${constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.setValue=HU(Q.type)}}class X${constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=PU(Q.type)}}class U${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,W){let $=this.seq;for(let Z=0,K=$.length;Z!==K;++Z){let H=$[Z];H.setValue(J,Q[H.id],W)}}}var d4=/(\w+)(\])?(\[|\.)?/g;function gW(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function IU(J,Q,W){let $=J.name,Z=$.length;d4.lastIndex=0;while(!0){let K=d4.exec($),H=d4.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){gW(W,U===void 0?new Y$(Y,J,Q):new X$(Y,J,Q));break}else{let G=W.map[Y];if(G===void 0)G=new U$(Y),gW(W,G);W=G}}}class Z1{constructor(J,Q){this.seq=[],this.map={};let W=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<W;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);IU(H,Y,this)}let $=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(K);else Z.push(K);if($.length>0)this.seq=$.concat(Z)}setValue(J,Q,W,$){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,W,$)}setOptional(J,Q,W){let $=Q[W];if($!==void 0)this.setValue(J,W,$)}static upload(J,Q,W,$){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=W[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,$)}}static seqWithValue(J,Q){let W=[];for(let $=0,Z=J.length;$!==Z;++$){let K=J[$];if(K.id in Q)W.push(K)}return W}}function pW(J,Q,W){let $=J.createShader(Q);return J.shaderSource($,W),J.compileShader($),$}var AU=37297,wU=0;function TU(J,Q){let W=J.split(`
`),$=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,W.length);for(let H=Z;H<K;H++){let Y=H+1;$.push(`${Y===Q?">":" "} ${Y}: ${W[H]}`)}return $.join(`
`)}var lW=new h0;function SU(J){d0._getMatrix(lW,d0.workingColorSpace,J);let Q=`mat3( ${lW.elements.map((W)=>W.toFixed(4))} )`;switch(d0.getTransfer(J)){case F4:return[Q,"LinearTransferOETF"];case L6:return[Q,"sRGBTransferOETF"];default:return C0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function mW(J,Q,W){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if($&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return W.toUpperCase()+`

`+K+`

`+TU(J.getShaderSource(Q),Y)}else return K}function jU(J,Q){let W=SU(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${W[1]}( vec4( ${W[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vU={[D3]:"Linear",[B3]:"Reinhard",[k3]:"Cineon",[_3]:"ACESFilmic",[C3]:"AgX",[P3]:"Neutral",[z3]:"Custom"};function yU(J,Q){let W=vU[Q];if(W===void 0)return C0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+W+"ToneMapping( color ); }"}var z9=new v;function hU(){d0.getLuminanceCoefficients(z9);let J=z9.x.toFixed(4),Q=z9.y.toFixed(4),W=z9.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${W} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function fU(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($1).join(`
`)}function xU(J){let Q=[];for(let W in J){let $=J[W];if($===!1)continue;Q.push("#define "+W+" "+$)}return Q.join(`
`)}function bU(J,Q){let W={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<$;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;W[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return W}function $1(J){return J!==""}function dW(J,Q){let W=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,W).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function uW(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var gU=/^[ \t]*#include +<([\w\d./]+)>/gm;function c4(J){return J.replace(gU,pU)}function pU(J,Q){let W=l0[Q];if(W===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return c4(W)}var lU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cW(J){return J.replace(lU,mU)}function mU(J,Q,W,$){let Z="";for(let K=parseInt(Q);K<parseInt(W);K++)Z+=$.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function nW(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var dU={[q7]:"SHADOWMAP_TYPE_PCF",[r7]:"SHADOWMAP_TYPE_VSM"};function uU(J){return dU[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cU={[e7]:"ENVMAP_MODE_REFRACTION"};function nU(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return cU[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sU={[eQ]:"ENVMAP_BLENDING_MULTIPLY",[JW]:"ENVMAP_BLENDING_MIX",[QW]:"ENVMAP_BLENDING_ADD"};function iU(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return sU[J.combine]||"ENVMAP_BLENDING_NONE"}function oU(J,Q,W,$){let Z=J.getContext(),K=W.defines,H=W.vertexShader,Y=W.fragmentShader,X=uU(W),U=W.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=nU(W),G=iU(W),N=fU(W),F=xU(K),q=Z.createProgram(),M,O,R=W.glslVersion?"#version "+W.glslVersion+`
`:"";if(W.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F].filter($1).join(`
`),M.length>0)M+=`
`;if(O=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F].filter($1).join(`
`),O.length>0)O+=`
`}else M=[nW(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F,W.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",W.batching?"#define USE_BATCHING":"",W.batchingColor?"#define USE_BATCHING_COLOR":"",W.instancing?"#define USE_INSTANCING":"",W.instancingColor?"#define USE_INSTANCING_COLOR":"",W.instancingMorph?"#define USE_INSTANCING_MORPH":"",W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.map?"#define USE_MAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+E:"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.displacementMap?"#define USE_DISPLACEMENTMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.mapUv?"#define MAP_UV "+W.mapUv:"",W.alphaMapUv?"#define ALPHAMAP_UV "+W.alphaMapUv:"",W.lightMapUv?"#define LIGHTMAP_UV "+W.lightMapUv:"",W.aoMapUv?"#define AOMAP_UV "+W.aoMapUv:"",W.emissiveMapUv?"#define EMISSIVEMAP_UV "+W.emissiveMapUv:"",W.bumpMapUv?"#define BUMPMAP_UV "+W.bumpMapUv:"",W.normalMapUv?"#define NORMALMAP_UV "+W.normalMapUv:"",W.displacementMapUv?"#define DISPLACEMENTMAP_UV "+W.displacementMapUv:"",W.metalnessMapUv?"#define METALNESSMAP_UV "+W.metalnessMapUv:"",W.roughnessMapUv?"#define ROUGHNESSMAP_UV "+W.roughnessMapUv:"",W.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+W.anisotropyMapUv:"",W.clearcoatMapUv?"#define CLEARCOATMAP_UV "+W.clearcoatMapUv:"",W.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+W.clearcoatNormalMapUv:"",W.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+W.clearcoatRoughnessMapUv:"",W.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+W.diffuseRoughnessMapUv:"",W.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+W.iridescenceMapUv:"",W.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+W.iridescenceThicknessMapUv:"",W.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+W.sheenColorMapUv:"",W.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+W.sheenRoughnessMapUv:"",W.specularMapUv?"#define SPECULARMAP_UV "+W.specularMapUv:"",W.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+W.specularColorMapUv:"",W.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+W.specularIntensityMapUv:"",W.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+W.transmissionMapUv:"",W.thicknessMapUv?"#define THICKNESSMAP_UV "+W.thicknessMapUv:"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexNormals?"#define HAS_NORMAL":"",W.vertexColors?"#define USE_COLOR":"",W.vertexAlphas?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.flatShading?"#define FLAT_SHADED":"",W.skinning?"#define USE_SKINNING":"",W.morphTargets?"#define USE_MORPHTARGETS":"",W.morphNormals&&W.flatShading===!1?"#define USE_MORPHNORMALS":"",W.morphColors?"#define USE_MORPHCOLORS":"",W.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+W.morphTextureStride:"",W.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+W.morphTargetsCount:"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.sizeAttenuation?"#define USE_SIZEATTENUATION":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter($1).join(`
`),O=[nW(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,F,W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",W.map?"#define USE_MAP":"",W.matcap?"#define USE_MATCAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+U:"",W.envMap?"#define "+E:"",W.envMap?"#define "+G:"",W.envMapPMREM?"#define ENVMAP_MAX_LOD "+W.envMapMaxLod+".0":"",W.envMapPMREM?"#define ENVMAP_SIZE "+W.envMapSize+".0":"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoat?"#define USE_CLEARCOAT":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.dispersion?"#define USE_DISPERSION":"",W.retroreflection?"#define USE_RETROREFLECTION":"",W.iridescence?"#define USE_IRIDESCENCE":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaTest?"#define USE_ALPHATEST":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.sheen?"#define USE_SHEEN":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexColors||W.instancingColor?"#define USE_COLOR":"",W.vertexAlphas||W.batchingColor?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.gradientMap?"#define USE_GRADIENTMAP":"",W.flatShading?"#define FLAT_SHADED":"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",W.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",W.toneMapping!==$2?"#define TONE_MAPPING":"",W.toneMapping!==$2?l0.tonemapping_pars_fragment:"",W.toneMapping!==$2?yU("toneMapping",W.toneMapping):"",W.dithering?"#define DITHERING":"",W.opaque?"#define OPAQUE":"",l0.colorspace_pars_fragment,jU("linearToOutputTexel",W.outputColorSpace),hU(),W.useDepthPacking?"#define DEPTH_PACKING "+W.depthPacking:"",`
`].filter($1).join(`
`);if(H=c4(H),H=dW(H,W),H=uW(H,W),Y=c4(Y),Y=dW(Y,W),Y=uW(Y,W),H=cW(H),Y=cW(Y),W.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,O=["#define varying in",W.glslVersion===M4?"":"layout(location = 0) out highp vec4 pc_fragColor;",W.glslVersion===M4?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let D=R+M+H,C=R+O+Y,V=pW(Z,Z.VERTEX_SHADER,D),_=pW(Z,Z.FRAGMENT_SHADER,C);if(Z.attachShader(q,V),Z.attachShader(q,_),W.index0AttributeName!==void 0)Z.bindAttribLocation(q,0,W.index0AttributeName);else if(W.hasPositionAttribute===!0)Z.bindAttribLocation(q,0,"position");Z.linkProgram(q);function I(p){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(q)||"",g=Z.getShaderInfoLog(V)||"",o=Z.getShaderInfoLog(_)||"",A=j.trim(),c=g.trim(),a=o.trim(),b=!0,K0=!0;if(Z.getProgramParameter(q,Z.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,q,V,_);else{let u=mW(Z,V,"vertex"),t=mW(Z,_,"fragment");y0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(q,Z.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+A+`
`+u+`
`+t)}else if(A!=="")C0("WebGLProgram: Program Info Log:",A);else if(c===""||a==="")K0=!1;if(K0)p.diagnostics={runnable:b,programLog:A,vertexShader:{log:c,prefix:M},fragmentShader:{log:a,prefix:O}}}Z.deleteShader(V),Z.deleteShader(_),L=new Z1(Z,q),z=bU(Z,q)}let L;this.getUniforms=function(){if(L===void 0)I(this);return L};let z;this.getAttributes=function(){if(z===void 0)I(this);return z};let T=W.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=Z.getProgramParameter(q,AU);return T},this.destroy=function(){$.releaseStatesOfProgram(this),Z.deleteProgram(q),this.program=void 0},this.type=W.shaderType,this.name=W.shaderName,this.id=wU++,this.cacheKey=Q,this.usedTimes=1,this.program=q,this.vertexShader=V,this.fragmentShader=_,this}var aU=0;class E${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,W){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(W)===!1)$.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let W of Q)if(W.usedTimes--,W.usedTimes===0)this.shaderCache.delete(W.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,W=Q.get(J);if(W===void 0)W=new Set,Q.set(J,W);return W}_getShaderStage(J){let Q=this.shaderCache,W=Q.get(J);if(W===void 0)W=new G$(J),Q.set(J,W);return W}}class G${constructor(J){this.id=aU++,this.code=J,this.usedTimes=0}}function rU(J){return J===M7||J===e1||J===J9}function tU(J,Q,W,$,Z,K){let H=new Z9,Y=new E$,X=new Set,U=[],E=new Map,G=$.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function q(L,z,T,p,j,g){let o=p.fog,A=j.geometry,c=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?p.environment:null,a=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,b=Q.get(L.envMap||c,a),K0=N[L.type],u=$.precision;if(L.precision!==null){if(u=$.getMaxPrecision(L.precision),u!==L.precision)C0("WebGLProgram.getParameters:",L.precision,"not supported, using",u,"instead.")}let t=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,W0=t!==void 0?t.length:0,k0=0;if(A.morphAttributes.position!==void 0)k0=1;if(A.morphAttributes.normal!==void 0)k0=2;if(A.morphAttributes.color!==void 0)k0=3;let i,Q0,D0,w0;if(K0){let q0=G2[K0];i=q0.vertexShader,Q0=q0.fragmentShader}else{i=L.vertexShader,Q0=L.fragmentShader;let q0=Y.getVertexShaderStage(L),E6=Y.getFragmentShaderStage(L);Y.update(L,q0,E6),D0=q0.id,w0=E6.id}let S0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),H6=j.isInstancedMesh===!0,c0=j.isBatchedMesh===!0,b0=!!L.map,k6=!!L.matcap,a0=!!b,A6=a0&&b.isPMREMTexture===!0,w6=!!L.aoMap,N5=!!L.lightMap,k5=!!L.bumpMap&&L.wireframe===!1,T6=!!L.normalMap,n6=!!L.displacementMap,F5=!!L.emissiveMap,q5=!!L.metalnessMap,m5=!!L.roughnessMap,y=L.anisotropy>0,d5=L.clearcoat>0,U6=L.diffuseRoughness>0,f6=L.dispersion>0,G0=L.retroreflectivity>0,V6=L.iridescence>0,j0=L.sheen>0,f0=L.transmission>0,s6=y&&!!L.anisotropyMap,P=d5&&!!L.clearcoatMap,B=d5&&!!L.clearcoatNormalMap,h=d5&&!!L.clearcoatRoughnessMap,e=U6&&!!L.diffuseRoughnessMap,r=V6&&!!L.iridescenceMap,Z0=V6&&!!L.iridescenceThicknessMap,X0=j0&&!!L.sheenColorMap,m=j0&&!!L.sheenRoughnessMap,s=!!L.specularMap,H0=!!L.specularColorMap,w=!!L.specularIntensityMap,n=f0&&!!L.transmissionMap,d=f0&&!!L.thicknessMap,J0=!!L.gradientMap,$0=!!L.alphaMap,E0=L.alphaTest>0,P0=!!L.alphaHash,z0=!!L.extensions,F0=$2;if(L.toneMapped){if(S0===null||S0.isXRRenderTarget===!0)F0=J.toneMapping}let A0=A6?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,g0={shaderID:K0,shaderType:L.type,shaderName:L.name,vertexShader:i,fragmentShader:Q0,defines:L.defines,customVertexShaderID:D0,customFragmentShaderID:w0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:u,batching:c0,batchingColor:c0&&j._colorsTexture!==null,instancing:H6,instancingColor:H6&&j.instanceColor!==null,instancingMorph:H6&&j.morphTexture!==null,outputColorSpace:S0===null?J.outputColorSpace:S0.isXRRenderTarget===!0?S0.texture.colorSpace:d0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:b0,matcap:k6,envMap:a0,envMapMode:a0&&b.mapping,envMapPMREM:A6,envMapMaxLod:A6?A0.length-1:null,envMapSize:A6?A0[0].width:null,aoMap:w6,lightMap:N5,bumpMap:k5,normalMap:T6,displacementMap:n6,emissiveMap:F5,normalMapObjectSpace:T6&&L.normalMapType===UW,normalMapTangentSpace:T6&&L.normalMapType===N4,packedNormalMap:T6&&L.normalMapType===N4&&rU(L.normalMap.format),metalnessMap:q5,roughnessMap:m5,anisotropy:y,anisotropyMap:s6,clearcoat:d5,clearcoatMap:P,clearcoatNormalMap:B,clearcoatRoughnessMap:h,diffuseRoughness:U6,diffuseRoughnessMap:e,dispersion:f6,retroreflection:G0,iridescence:V6,iridescenceMap:r,iridescenceThicknessMap:Z0,sheen:j0,sheenColorMap:X0,sheenRoughnessMap:m,specularMap:s,specularColorMap:H0,specularIntensityMap:w,transmission:f0,transmissionMap:n,thicknessMap:d,gradientMap:J0,opaque:L.transparent===!1&&L.blending===p8&&L.alphaToCoverage===!1,alphaMap:$0,alphaTest:E0,alphaHash:P0,combine:L.combine,mapUv:b0&&F(L.map.channel),aoMapUv:w6&&F(L.aoMap.channel),lightMapUv:N5&&F(L.lightMap.channel),bumpMapUv:k5&&F(L.bumpMap.channel),normalMapUv:T6&&F(L.normalMap.channel),displacementMapUv:n6&&F(L.displacementMap.channel),emissiveMapUv:F5&&F(L.emissiveMap.channel),metalnessMapUv:q5&&F(L.metalnessMap.channel),roughnessMapUv:m5&&F(L.roughnessMap.channel),anisotropyMapUv:s6&&F(L.anisotropyMap.channel),clearcoatMapUv:P&&F(L.clearcoatMap.channel),clearcoatNormalMapUv:B&&F(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:h&&F(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&F(L.diffuseRoughnessMap.channel),iridescenceMapUv:r&&F(L.iridescenceMap.channel),iridescenceThicknessMapUv:Z0&&F(L.iridescenceThicknessMap.channel),sheenColorMapUv:X0&&F(L.sheenColorMap.channel),sheenRoughnessMapUv:m&&F(L.sheenRoughnessMap.channel),specularMapUv:s&&F(L.specularMap.channel),specularColorMapUv:H0&&F(L.specularColorMap.channel),specularIntensityMapUv:w&&F(L.specularIntensityMap.channel),transmissionMapUv:n&&F(L.transmissionMap.channel),thicknessMapUv:d&&F(L.thicknessMap.channel),alphaMapUv:$0&&F(L.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(T6||y),vertexNormals:!!A.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!A.attributes.uv&&(b0||$0),fog:!!o,useFog:L.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||A.attributes.normal===void 0&&T6===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:B0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:W0,morphTextureStride:k0,numSunLights:z.sun.length,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numSunLightShadows:z.sunShadowMap.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numLightProbeGrids:g.filter((q0)=>q0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:F0,decodeVideoTexture:b0&&L.map.isVideoTexture===!0&&d0.getTransfer(L.map.colorSpace)===L6,decodeVideoTextureEmissive:F5&&L.emissiveMap.isVideoTexture===!0&&d0.getTransfer(L.emissiveMap.colorSpace)===L6,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===e6,flipSided:L.side===t6,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:z0&&L.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z0&&L.extensions.multiDraw===!0||c0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return g0.vertexUv1s=X.has(1),g0.vertexUv2s=X.has(2),g0.vertexUv3s=X.has(3),X.clear(),g0}function M(L){let z=[];if(L.shaderID)z.push(L.shaderID);else z.push(L.customVertexShaderID),z.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let T in L.defines)z.push(T),z.push(L.defines[T]);if(L.isRawShaderMaterial===!1)O(z,L),R(z,L),z.push(J.outputColorSpace);return z.push(L.customProgramCacheKey),z.join()}function O(L,z){L.push(z.precision),L.push(z.outputColorSpace),L.push(z.envMapMode),L.push(z.envMapPMREM),L.push(z.envMapMaxLod),L.push(z.envMapSize),L.push(z.mapUv),L.push(z.alphaMapUv),L.push(z.lightMapUv),L.push(z.aoMapUv),L.push(z.bumpMapUv),L.push(z.normalMapUv),L.push(z.displacementMapUv),L.push(z.emissiveMapUv),L.push(z.metalnessMapUv),L.push(z.roughnessMapUv),L.push(z.anisotropyMapUv),L.push(z.clearcoatMapUv),L.push(z.clearcoatNormalMapUv),L.push(z.clearcoatRoughnessMapUv),L.push(z.diffuseRoughnessMapUv),L.push(z.iridescenceMapUv),L.push(z.iridescenceThicknessMapUv),L.push(z.sheenColorMapUv),L.push(z.sheenRoughnessMapUv),L.push(z.specularMapUv),L.push(z.specularColorMapUv),L.push(z.specularIntensityMapUv),L.push(z.transmissionMapUv),L.push(z.thicknessMapUv),L.push(z.combine),L.push(z.fogExp2),L.push(z.sizeAttenuation),L.push(z.morphTargetsCount),L.push(z.numSunLights),L.push(z.numDirLights),L.push(z.numPointLights),L.push(z.numSpotLights),L.push(z.numSpotLightMaps),L.push(z.numHemiLights),L.push(z.numRectAreaLights),L.push(z.numSunLightShadows),L.push(z.numDirLightShadows),L.push(z.numPointLightShadows),L.push(z.numSpotLightShadows),L.push(z.numSpotLightShadowsWithMaps),L.push(z.numLightProbes),L.push(z.numLightProbeGrids),L.push(z.shadowMapType),L.push(z.toneMapping),L.push(z.numClippingPlanes),L.push(z.numClipIntersection),L.push(z.depthPacking)}function R(L,z){if(H.disableAll(),z.instancing)H.enable(0);if(z.instancingColor)H.enable(1);if(z.instancingMorph)H.enable(2);if(z.matcap)H.enable(3);if(z.envMap)H.enable(4);if(z.normalMapObjectSpace)H.enable(5);if(z.normalMapTangentSpace)H.enable(6);if(z.clearcoat)H.enable(7);if(z.iridescence)H.enable(8);if(z.alphaTest)H.enable(9);if(z.vertexColors)H.enable(10);if(z.vertexAlphas)H.enable(11);if(z.vertexUv1s)H.enable(12);if(z.vertexUv2s)H.enable(13);if(z.vertexUv3s)H.enable(14);if(z.vertexTangents)H.enable(15);if(z.anisotropy)H.enable(16);if(z.alphaHash)H.enable(17);if(z.batching)H.enable(18);if(z.dispersion)H.enable(19);if(z.retroreflection)H.enable(24);if(z.diffuseRoughness)H.enable(25);if(z.batchingColor)H.enable(20);if(z.gradientMap)H.enable(21);if(z.packedNormalMap)H.enable(22);if(z.vertexNormals)H.enable(23);if(L.push(H.mask),H.disableAll(),z.fog)H.enable(0);if(z.useFog)H.enable(1);if(z.flatShading)H.enable(2);if(z.logarithmicDepthBuffer)H.enable(3);if(z.reversedDepthBuffer)H.enable(4);if(z.skinning)H.enable(5);if(z.morphTargets)H.enable(6);if(z.morphNormals)H.enable(7);if(z.morphColors)H.enable(8);if(z.premultipliedAlpha)H.enable(9);if(z.shadowMapEnabled)H.enable(10);if(z.doubleSided)H.enable(11);if(z.flipSided)H.enable(12);if(z.useDepthPacking)H.enable(13);if(z.dithering)H.enable(14);if(z.transmission)H.enable(15);if(z.sheen)H.enable(16);if(z.opaque)H.enable(17);if(z.pointsUvs)H.enable(18);if(z.decodeVideoTexture)H.enable(19);if(z.decodeVideoTextureEmissive)H.enable(20);if(z.alphaToCoverage)H.enable(21);if(z.numLightProbeGrids>0)H.enable(22);if(z.hasPositionAttribute)H.enable(23);L.push(H.mask)}function D(L){let z=N[L.type],T;if(z){let p=G2[z];T=BW.clone(p.uniforms)}else T=L.uniforms;return T}function C(L,z){let T=E.get(z);if(T!==void 0)++T.usedTimes;else T=new oU(J,z,L,Z),U.push(T),E.set(z,T);return T}function V(L){if(--L.usedTimes===0){let z=U.indexOf(L);U[z]=U[U.length-1],U.pop(),E.delete(L.cacheKey),L.destroy()}}function _(L){Y.remove(L)}function I(){Y.dispose()}return{getParameters:q,getProgramCacheKey:M,getUniforms:D,acquireProgram:C,releaseProgram:V,releaseShaderCache:_,programs:U,dispose:I}}function eU(){let J=new WeakMap;function Q(H){return J.has(H)}function W(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function $(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:W,remove:$,update:Z,dispose:K}}function JE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function sW(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function iW(){let J=[],Q=0,W=[],$=[],Z=[];function K(){Q=0,W.length=0,$.length=0,Z.length=0}function H(N){let F=0;if(N.isInstancedMesh)F+=2;if(N.isSkinnedMesh)F+=1;return F}function Y(N,F,q,M,O,R){let D=J[Q];if(D===void 0)D={id:N.id,object:N,geometry:F,material:q,materialVariant:H(N),groupOrder:M,renderOrder:N.renderOrder,z:O,group:R},J[Q]=D;else D.id=N.id,D.object=N,D.geometry=F,D.material=q,D.materialVariant=H(N),D.groupOrder=M,D.renderOrder=N.renderOrder,D.z=O,D.group=R;return Q++,D}function X(N,F,q,M,O,R,D){if(D.reversedDepth===!0)O=-O;let C=Y(N,F,q,M,O,R);if(q.transmission>0)$.push(C);else if(q.transparent===!0)Z.push(C);else W.push(C)}function U(N,F,q,M,O,R){let D=Y(N,F,q,M,O,R);if(q.transmission>0)$.unshift(D);else if(q.transparent===!0)Z.unshift(D);else W.unshift(D)}function E(N,F){if(W.length>1)W.sort(N||JE);if($.length>1)$.sort(F||sW);if(Z.length>1)Z.sort(F||sW)}function G(){for(let N=Q,F=J.length;N<F;N++){let q=J[N];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:W,transmissive:$,transparent:Z,init:K,push:X,unshift:U,finish:G,sort:E}}function QE(){let J=new WeakMap;function Q($,Z){let K=J.get($),H;if(K===void 0)H=new iW,J.set($,[H]);else if(Z>=K.length)H=new iW,K.push(H);else H=K[Z];return H}function W(){J=new WeakMap}return{get:Q,dispose:W}}function WE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={direction:new v,color:new I0};break;case"SpotLight":W={position:new v,direction:new v,color:new I0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":W={position:new v,color:new I0,distance:0,decay:0};break;case"HemisphereLight":W={direction:new v,skyColor:new I0,groundColor:new I0};break;case"RectAreaLight":W={color:new I0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=W,W}}}function $E(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v0};break;case"SpotLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v0};break;case"PointLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=W,W}}}var ZE=0;function KE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function HE(J){let Q=new WE,W=$E(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new v);let Z=new v,K=new T0,H=new T0;function Y(U){let E=0,G=0,N=0;for(let g=0;g<9;g++)$.probe[g].set(0,0,0);let F=0,q=0,M=0,O=0,R=0,D=0,C=0,V=0,_=0,I=0,L=0,z=0,T=0,p=0;U.sort(KE);for(let g=0,o=U.length;g<o;g++){let A=U[g],c=A.color,a=A.intensity,b=A.distance,K0=null;if(A.shadow&&A.shadow.map)if(A.shadow.map.texture.format===M7)K0=A.shadow.map.texture;else K0=A.shadow.map.depthTexture||A.shadow.map.texture;if(A.isAmbientLight)E+=c.r*a,G+=c.g*a,N+=c.b*a;else if(A.isLightProbe){for(let u=0;u<9;u++)$.probe[u].addScaledVector(A.sh.coefficients[u],a);p++}else if(A.isSunLight){let u=Q.get(A);if(u.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let t=A.shadow,W0=W.get(A);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),$.sunShadow[q]=W0,$.sunShadowMap[q]=K0;let k0=t.getViewportCount();for(let i=0;i<k0;i++)$.sunShadowMatrix[M+i]=t.getMatrix(i),$.sunShadowCascade[M+i]=t._cascadeData[i];M+=k0,q++}$.sun[F]=u,F++}else if(A.isDirectionalLight){let u=Q.get(A);if(u.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let t=A.shadow,W0=W.get(A);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.directionalShadow[O]=W0,$.directionalShadowMap[O]=K0,$.directionalShadowMatrix[O]=A.shadow.matrix,_++}$.directional[O]=u,O++}else if(A.isSpotLight){let u=Q.get(A);u.position.setFromMatrixPosition(A.matrixWorld),u.color.copy(c).multiplyScalar(a),u.distance=b,u.coneCos=Math.cos(A.angle),u.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),u.decay=A.decay,$.spot[D]=u;let t=A.shadow;if(A.map){if($.spotLightMap[z]=A.map,z++,t.updateMatrices(A),A.castShadow)T++}if($.spotLightMatrix[D]=t.matrix,A.castShadow){let W0=W.get(A);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.spotShadow[D]=W0,$.spotShadowMap[D]=K0,L++}D++}else if(A.isRectAreaLight){let u=Q.get(A);u.color.copy(c).multiplyScalar(a),u.halfWidth.set(A.width*0.5,0,0),u.halfHeight.set(0,A.height*0.5,0),$.rectArea[C]=u,C++}else if(A.isPointLight){let u=Q.get(A);if(u.color.copy(A.color).multiplyScalar(A.intensity),u.distance=A.distance,u.decay=A.decay,A.castShadow){let t=A.shadow,W0=W.get(A);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,W0.shadowCameraNear=t.camera.near,W0.shadowCameraFar=t.camera.far,$.pointShadow[R]=W0,$.pointShadowMap[R]=K0,$.pointShadowMatrix[R]=A.shadow.matrix,I++}$.point[R]=u,R++}else if(A.isHemisphereLight){let u=Q.get(A);u.skyColor.copy(A.color).multiplyScalar(a),u.groundColor.copy(A.groundColor).multiplyScalar(a),$.hemi[V]=u,V++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=N0.LTC_FLOAT_1,$.rectAreaLTC2=N0.LTC_FLOAT_2;else $.rectAreaLTC1=N0.LTC_HALF_1,$.rectAreaLTC2=N0.LTC_HALF_2;$.ambient[0]=E,$.ambient[1]=G,$.ambient[2]=N;let j=$.hash;if(j.sunLength!==F||j.directionalLength!==O||j.pointLength!==R||j.spotLength!==D||j.rectAreaLength!==C||j.hemiLength!==V||j.numSunShadows!==q||j.numDirectionalShadows!==_||j.numPointShadows!==I||j.numSpotShadows!==L||j.numSpotMaps!==z||j.numLightProbes!==p)$.sun.length=F,$.directional.length=O,$.spot.length=D,$.rectArea.length=C,$.point.length=R,$.hemi.length=V,$.sunShadow.length=q,$.sunShadowMap.length=q,$.sunShadowMatrix.length=M,$.sunShadowCascade.length=M,$.directionalShadow.length=_,$.directionalShadowMap.length=_,$.directionalShadowMatrix.length=_,$.pointShadow.length=I,$.pointShadowMap.length=I,$.pointShadowMatrix.length=I,$.spotShadow.length=L,$.spotShadowMap.length=L,$.spotLightMatrix.length=L+z-T,$.spotLightMap.length=z,$.numSpotLightShadowsWithMaps=T,$.numLightProbes=p,j.sunLength=F,j.directionalLength=O,j.pointLength=R,j.spotLength=D,j.rectAreaLength=C,j.hemiLength=V,j.numSunShadows=q,j.numDirectionalShadows=_,j.numPointShadows=I,j.numSpotShadows=L,j.numSpotMaps=z,j.numLightProbes=p,$.version=ZE++}function X(U,E){let G=0,N=0,F=0,q=0,M=0,O=0,R=E.matrixWorldInverse;for(let D=0,C=U.length;D<C;D++){let V=U[D];if(V.isSunLight){let _=$.sun[G];_.direction.setFromMatrixPosition(V.matrixWorld),_.direction.transformDirection(R),G++}else if(V.isDirectionalLight){let _=$.directional[N];_.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(R),N++}else if(V.isSpotLight){let _=$.spot[q];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(R),_.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(R),q++}else if(V.isRectAreaLight){let _=$.rectArea[M];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(R),H.identity(),K.copy(V.matrixWorld),K.premultiply(R),H.extractRotation(K),_.halfWidth.set(V.width*0.5,0,0),_.halfHeight.set(0,V.height*0.5,0),_.halfWidth.applyMatrix4(H),_.halfHeight.applyMatrix4(H),M++}else if(V.isPointLight){let _=$.point[F];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(R),F++}else if(V.isHemisphereLight){let _=$.hemi[O];_.direction.setFromMatrixPosition(V.matrixWorld),_.direction.transformDirection(R),O++}}}return{setup:Y,setupView:X,state:$}}function oW(J){let Q=new HE(J),W=[],$=[],Z=[];function K(G){E.camera=G,W.length=0,$.length=0,Z.length=0}function H(G){if(G.isLightProbeGrid)Z.push(G);else W.push(G)}function Y(G){$.push(G)}function X(){Q.setup(W),Z.sort((G,N)=>G.priority-N.priority||G.id-N.id)}function U(G){Q.setupView(W,G)}let E={lightsArray:W,shadowsArray:$,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:E,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function YE(J){let Q=new WeakMap;function W(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new oW(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new oW(J),H.push(Y);else Y=H[K];return Y}function $(){Q=new WeakMap}return{get:W,dispose:$}}var XE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UE=`uniform sampler2D shadow_pass;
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
}`,EE=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],GE=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],aW=new T0,W1=new v,u4=new v;function NE(J,Q,W){let $=new F7,Z=new v0,K=new v0,H=new G6,Y=new w4,X=new T4,U={},E=W.maxTextureSize,G={[c2]:t6,[t6]:c2,[e6]:e6},N=new V5({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new v0},radius:{value:4}},vertexShader:XE,fragmentShader:UE}),F=N.clone();F.defines.HORIZONTAL_PASS=1;let q=new C6;q.setAttribute("position",new u6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new l6(q,N),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q7;let R=this.type;this.render=function(I,L,z){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(I.length===0)return;if(this.type===CQ)C0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=q7;let T=J.getRenderTarget(),p=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(O7),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let o=R!==this.type;if(o)L.traverse(function(A){if(A.material)if(Array.isArray(A.material))A.material.forEach((c)=>c.needsUpdate=!0);else A.material.needsUpdate=!0});for(let A=0,c=I.length;A<c;A++){let a=I[A],b=a.shadow;if(b===void 0){C0("WebGLShadowMap:",a,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;Z.copy(b.mapSize);let K0=b.getFrameExtents();if(Z.multiply(K0),K.copy(b.mapSize),Z.x>E||Z.y>E){if(Z.x>E)K.x=Math.floor(E/K0.x),Z.x=K.x*K0.x,b.mapSize.x=K.x;if(Z.y>E)K.y=Math.floor(E/K0.y),Z.y=K.y*K0.y,b.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=u,b.map===null||o===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===r7){if(a.isPointLight){C0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new O5(Z.x,Z.y,{format:M7,type:b5,minFilter:J5,magFilter:J5,generateMipmaps:!1}),b.map.texture.name=a.name+".shadowMap",b.map.depthTexture=new X2(Z.x,Z.y,w2),b.map.depthTexture.name=a.name+".shadowMapDepth",b.map.depthTexture.format=$8,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=i5,b.map.depthTexture.magFilter=i5}else{if(a.isPointLight)b.map=new P9(Z.x),b.map.depthTexture=new F9(Z.x,n2);else b.map=new O5(Z.x,Z.y),b.map.depthTexture=new X2(Z.x,Z.y,n2);if(b.map.depthTexture.name=a.name+".shadowMap",b.map.depthTexture.format=$8,this.type===q7)b.map.depthTexture.compareFunction=u?O4:q4,b.map.depthTexture.minFilter=J5,b.map.depthTexture.magFilter=J5;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=i5,b.map.depthTexture.magFilter=i5}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==Z.x||b.map.height!==Z.y))b.map.setSize(Z.x,Z.y);let t=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(a.isPointLight!==!0)b.updateMatrices(a,z);let W0=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:z.layers;for(let k0=0;k0<t;k0++){let i=b.getCamera(k0);if(a.isPointLight){let{camera:Q0,matrix:D0}=b,w0=a.distance||Q0.far;if(w0!==Q0.far)Q0.far=w0,Q0.updateProjectionMatrix();W1.setFromMatrixPosition(a.matrixWorld),Q0.position.copy(W1),u4.copy(Q0.position),u4.add(EE[k0]),Q0.up.copy(GE[k0]),Q0.lookAt(u4),Q0.updateMatrixWorld(),D0.makeTranslation(-W1.x,-W1.y,-W1.z),aW.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),b._frustum.setFromProjectionMatrix(aW,Q0.coordinateSystem,Q0.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,k0),J.clear();else{if(k0===0)J.setRenderTarget(b.map),J.clear();let Q0=b.getViewport(k0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),g.viewport(H)}$=b.getFrustum(k0),V(L,z,i,a,W0,this.type)}if(b.isPointLightShadow!==!0&&this.type===r7)D(b,z);b.needsUpdate=!1}R=this.type,O.needsUpdate=!1,J.setRenderTarget(T,p,j)};function D(I,L){let z=Q.update(M);if(N.defines.VSM_SAMPLES!==I.blurSamples)N.defines.VSM_SAMPLES=I.blurSamples,F.defines.VSM_SAMPLES=I.blurSamples,N.needsUpdate=!0,F.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new O5(Z.x,Z.y,{format:M7,type:b5});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);N.uniforms.shadow_pass.value=I.map.depthTexture,N.uniforms.resolution.value.set(I.map.width,I.map.height),N.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(L,null,z,N,M,null),F.uniforms.shadow_pass.value=I.mapPass.texture,F.uniforms.resolution.value.set(I.map.width,I.map.height),F.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(L,null,z,F,M,null)}function C(I,L,z,T){let p=null,j=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(j!==void 0)p=j;else if(p=z.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let g=p.uuid,o=L.uuid,A=U[g];if(A===void 0)A={},U[g]=A;let c=A[o];if(c===void 0)c=p.clone(),A[o]=c,L.addEventListener("dispose",_);p=c}if(p.visible=L.visible,p.wireframe=L.wireframe,T===r7)p.side=L.shadowSide!==null?L.shadowSide:L.side;else p.side=L.shadowSide!==null?L.shadowSide:G[L.side];if(p.alphaMap=L.alphaMap,p.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,p.map=L.map,p.clipShadows=L.clipShadows,p.clippingPlanes=L.clippingPlanes,p.clipIntersection=L.clipIntersection,p.displacementMap=L.displacementMap,p.displacementScale=L.displacementScale,p.displacementBias=L.displacementBias,p.wireframeLinewidth=L.wireframeLinewidth,p.linewidth=L.linewidth,z.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let g=J.properties.get(p);g.light=z}return p}function V(I,L,z,T,p,j){if(I.visible===!1)return;if(I.layers.test(p)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&j===r7)&&(!I.frustumCulled||I.intersectsFrustum($))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);let A=Q.update(I),c=I.material;if(Array.isArray(c)){let a=A.groups;for(let b=0,K0=a.length;b<K0;b++){let u=a[b],t=c[u.materialIndex];if(t&&t.visible){let W0=C(I,t,T,j);I.onBeforeShadow(J,I,L,z,A,W0,u),J.renderBufferDirect(z,null,A,W0,I,u),I.onAfterShadow(J,I,L,z,A,W0,u)}}}else if(c.visible){let a=C(I,c,T,j);I.onBeforeShadow(J,I,L,z,A,a,null),J.renderBufferDirect(z,null,A,a,I,null),I.onAfterShadow(J,I,L,z,A,a,null)}}}let o=I.children;for(let A=0,c=o.length;A<c;A++)V(o[A],L,z,T,p,j)}function _(I){I.target.removeEventListener("dispose",_);for(let z in U){let T=U[z],p=I.target.uuid;if(p in T)T[p].dispose(),delete T[p]}}}function FE(J,Q){function W(){let w=!1,n=new G6,d=null,J0=new G6(0,0,0,0);return{setMask:function($0){if(d!==$0&&!w)J.colorMask($0,$0,$0,$0),d=$0},setLocked:function($0){w=$0},setClear:function($0,E0,P0,z0,F0){if(F0===!0)$0*=z0,E0*=z0,P0*=z0;if(n.set($0,E0,P0,z0),J0.equals(n)===!1)J.clearColor($0,E0,P0,z0),J0.copy(n)},reset:function(){w=!1,d=null,J0.set(-1,0,0,0)}}}function $(){let w=!1,n=!1,d=null,J0=null,$0=null;return{setReversed:function(E0){if(n!==E0){let P0=Q.get("EXT_clip_control");if(E0)P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.ZERO_TO_ONE_EXT);else P0.clipControlEXT(P0.LOWER_LEFT_EXT,P0.NEGATIVE_ONE_TO_ONE_EXT);n=E0;let z0=$0;$0=null,this.setClear(z0)}},getReversed:function(){return n},setTest:function(E0){if(E0)B0(J.DEPTH_TEST);else H6(J.DEPTH_TEST)},setMask:function(E0){if(d!==E0&&!w)J.depthMask(E0),d=E0},setFunc:function(E0){if(n)E0=MW[E0];if(J0!==E0){switch(E0){case nQ:J.depthFunc(J.NEVER);break;case sQ:J.depthFunc(J.ALWAYS);break;case iQ:J.depthFunc(J.LESS);break;case V3:J.depthFunc(J.LEQUAL);break;case oQ:J.depthFunc(J.EQUAL);break;case aQ:J.depthFunc(J.GEQUAL);break;case rQ:J.depthFunc(J.GREATER);break;case tQ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=E0}},setLocked:function(E0){w=E0},setClear:function(E0){if($0!==E0){if($0=E0,n)E0=1-E0;J.clearDepth(E0)}},reset:function(){w=!1,d=null,J0=null,$0=null,n=!1}}}function Z(){let w=!1,n=null,d=null,J0=null,$0=null,E0=null,P0=null,z0=null,F0=null;return{setTest:function(A0){if(!w)if(A0)B0(J.STENCIL_TEST);else H6(J.STENCIL_TEST)},setMask:function(A0){if(n!==A0&&!w)J.stencilMask(A0),n=A0},setFunc:function(A0,g0,q0){if(d!==A0||J0!==g0||$0!==q0)J.stencilFunc(A0,g0,q0),d=A0,J0=g0,$0=q0},setOp:function(A0,g0,q0){if(E0!==A0||P0!==g0||z0!==q0)J.stencilOp(A0,g0,q0),E0=A0,P0=g0,z0=q0},setLocked:function(A0){w=A0},setClear:function(A0){if(F0!==A0)J.clearStencil(A0),F0=A0},reset:function(){w=!1,n=null,d=null,J0=null,$0=null,E0=null,P0=null,z0=null,F0=null}}}let K=new W,H=new $,Y=new Z,X={},U=new WeakMap,E={},G={},N={},F=new WeakMap,q=[],M=null,O=!1,R=null,D=null,C=null,V=null,_=null,I=null,L=null,z=new I0(0,0,0),T=0,p=!1,j=null,g=null,o=null,A=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,K0=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)K0=parseFloat(/^WebGL (\d)/.exec(u)[1]),b=K0>=1;else if(u.indexOf("OpenGL ES")!==-1)K0=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),b=K0>=2;let t=null,W0={},k0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),Q0=new G6().fromArray(k0),D0=new G6().fromArray(i);function w0(w,n,d,J0){let $0=new Uint8Array(4),E0=J.createTexture();J.bindTexture(w,E0),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let P0=0;P0<d;P0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,$0);else J.texImage2D(n+P0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,$0);return E0}let S0={};S0[J.TEXTURE_2D]=w0(J.TEXTURE_2D,J.TEXTURE_2D,1),S0[J.TEXTURE_CUBE_MAP]=w0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),S0[J.TEXTURE_2D_ARRAY]=w0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),S0[J.TEXTURE_3D]=w0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),B0(J.DEPTH_TEST),H.setFunc(V3),k5(!1),T6(R3),B0(J.CULL_FACE),w6(O7);function B0(w){if(E[w]!==!0)J.enable(w),E[w]=!0}function H6(w){if(E[w]!==!1)J.disable(w),E[w]=!1}function c0(w,n){if(N[w]!==n){if(J.bindFramebuffer(w,n),N[w]=n,w===J.DRAW_FRAMEBUFFER)N[J.FRAMEBUFFER]=n;if(w===J.FRAMEBUFFER)N[J.DRAW_FRAMEBUFFER]=n;return!0}return!1}function b0(w,n){let d=q,J0=!1;if(w){if(d=F.get(n),d===void 0)d=[],F.set(n,d);let $0=w.textures;if(d.length!==$0.length||d[0]!==J.COLOR_ATTACHMENT0){for(let E0=0,P0=$0.length;E0<P0;E0++)d[E0]=J.COLOR_ATTACHMENT0+E0;d.length=$0.length,J0=!0}}else if(d[0]!==J.BACK)d[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(d)}function k6(w){if(M!==w)return J.useProgram(w),M=w,!0;return!1}let a0={[t7]:J.FUNC_ADD,[IQ]:J.FUNC_SUBTRACT,[AQ]:J.FUNC_REVERSE_SUBTRACT};a0[wQ]=J.MIN,a0[TQ]=J.MAX;let A6={[SQ]:J.ZERO,[jQ]:J.ONE,[vQ]:J.SRC_COLOR,[hQ]:J.SRC_ALPHA,[lQ]:J.SRC_ALPHA_SATURATE,[gQ]:J.DST_COLOR,[xQ]:J.DST_ALPHA,[yQ]:J.ONE_MINUS_SRC_COLOR,[fQ]:J.ONE_MINUS_SRC_ALPHA,[pQ]:J.ONE_MINUS_DST_COLOR,[bQ]:J.ONE_MINUS_DST_ALPHA,[mQ]:J.CONSTANT_COLOR,[dQ]:J.ONE_MINUS_CONSTANT_COLOR,[uQ]:J.CONSTANT_ALPHA,[cQ]:J.ONE_MINUS_CONSTANT_ALPHA};function w6(w,n,d,J0,$0,E0,P0,z0,F0,A0){if(w===O7){if(O===!0)H6(J.BLEND),O=!1;return}if(O===!1)B0(J.BLEND),O=!0;if(w!==PQ){if(w!==R||A0!==p){if(D!==t7||_!==t7)J.blendEquation(J.FUNC_ADD),D=t7,_=t7;if(A0)switch(w){case p8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case A2:J.blendFunc(J.ONE,J.ONE);break;case L3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case M3:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:y0("WebGLState: Invalid blending: ",w);break}else switch(w){case p8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case A2:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case L3:y0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M3:y0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:y0("WebGLState: Invalid blending: ",w);break}C=null,V=null,I=null,L=null,z.set(0,0,0),T=0,R=w,p=A0}return}if($0=$0||n,E0=E0||d,P0=P0||J0,n!==D||$0!==_)J.blendEquationSeparate(a0[n],a0[$0]),D=n,_=$0;if(d!==C||J0!==V||E0!==I||P0!==L)J.blendFuncSeparate(A6[d],A6[J0],A6[E0],A6[P0]),C=d,V=J0,I=E0,L=P0;if(z0.equals(z)===!1||F0!==T)J.blendColor(z0.r,z0.g,z0.b,F0),z.copy(z0),T=F0;R=w,p=!1}function N5(w,n){w.side===e6?H6(J.CULL_FACE):B0(J.CULL_FACE);let d=w.side===t6;if(n)d=!d;k5(d),w.blending===p8&&w.transparent===!1?w6(O7):w6(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),H.setFunc(w.depthFunc),H.setTest(w.depthTest),H.setMask(w.depthWrite),K.setMask(w.colorWrite);let J0=w.stencilWrite;if(Y.setTest(J0),J0)Y.setMask(w.stencilWriteMask),Y.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),Y.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);F5(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?B0(J.SAMPLE_ALPHA_TO_COVERAGE):H6(J.SAMPLE_ALPHA_TO_COVERAGE)}function k5(w){if(j!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);j=w}}function T6(w){if(w!==_Q){if(B0(J.CULL_FACE),w!==g)if(w===R3)J.cullFace(J.BACK);else if(w===zQ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H6(J.CULL_FACE);g=w}function n6(w){if(w!==o){if(b)J.lineWidth(w);o=w}}function F5(w,n,d){if(w){if(B0(J.POLYGON_OFFSET_FILL),A!==n||c!==d){if(A=n,c=d,H.getReversed())n=-n,d=-d;J.polygonOffset(n,d)}}else H6(J.POLYGON_OFFSET_FILL)}function q5(w){if(w)B0(J.SCISSOR_TEST);else H6(J.SCISSOR_TEST)}function m5(w){if(w===void 0)w=J.TEXTURE0+a-1;if(t!==w)J.activeTexture(w),t=w}function y(w,n,d){if(d===void 0)if(t===null)d=J.TEXTURE0+a-1;else d=t;let J0=W0[d];if(J0===void 0)J0={type:void 0,texture:void 0},W0[d]=J0;if(J0.type!==w||J0.texture!==n){if(t!==d)J.activeTexture(d),t=d;J.bindTexture(w,n||S0[w]),J0.type=w,J0.texture=n}}function d5(){let w=W0[t];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function U6(){try{J.compressedTexImage2D(...arguments)}catch(w){y0("WebGLState:",w)}}function f6(){try{J.compressedTexImage3D(...arguments)}catch(w){y0("WebGLState:",w)}}function G0(){try{J.texSubImage2D(...arguments)}catch(w){y0("WebGLState:",w)}}function V6(){try{J.texSubImage3D(...arguments)}catch(w){y0("WebGLState:",w)}}function j0(){try{J.compressedTexSubImage2D(...arguments)}catch(w){y0("WebGLState:",w)}}function f0(){try{J.compressedTexSubImage3D(...arguments)}catch(w){y0("WebGLState:",w)}}function s6(){try{J.texStorage2D(...arguments)}catch(w){y0("WebGLState:",w)}}function P(){try{J.texStorage3D(...arguments)}catch(w){y0("WebGLState:",w)}}function B(){try{J.texImage2D(...arguments)}catch(w){y0("WebGLState:",w)}}function h(){try{J.texImage3D(...arguments)}catch(w){y0("WebGLState:",w)}}function e(w){if(G[w]!==void 0)return G[w];else return J.getParameter(w)}function r(w,n){if(G[w]!==n)J.pixelStorei(w,n),G[w]=n}function Z0(w){if(Q0.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),Q0.copy(w)}function X0(w){if(D0.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),D0.copy(w)}function m(w,n){let d=U.get(n);if(d===void 0)d=new WeakMap,U.set(n,d);let J0=d.get(w);if(J0===void 0)J0=J.getUniformBlockIndex(n,w.name),J.uniformBlockBinding(n,J0,J0),d.set(w,J0)}function s(w,n,d){let $0=U.get(n).get(w);if(X[$0]!==d)J.bindBufferBase(J.UNIFORM_BUFFER,$0,d),X[$0]=d}function H0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},G={},t=null,W0={},N={},X={},F=new WeakMap,q=[],M=null,O=!1,R=null,D=null,C=null,V=null,_=null,I=null,L=null,z=new I0(0,0,0),T=0,p=!1,j=null,g=null,o=null,A=null,c=null,Q0.set(0,0,J.canvas.width,J.canvas.height),D0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:B0,disable:H6,bindFramebuffer:c0,drawBuffers:b0,useProgram:k6,setBlending:w6,setMaterial:N5,setFlipSided:k5,setCullFace:T6,setLineWidth:n6,setPolygonOffset:F5,setScissorTest:q5,activeTexture:m5,bindTexture:y,unbindTexture:d5,compressedTexImage2D:U6,compressedTexImage3D:f6,texImage2D:B,texImage3D:h,pixelStorei:r,getParameter:e,updateUBOMapping:m,uniformBlockBinding:s,texStorage2D:s6,texStorage3D:P,texSubImage2D:G0,texSubImage3D:V6,compressedTexSubImage2D:j0,compressedTexSubImage3D:f0,scissor:Z0,viewport:X0,reset:H0}}function qE(J,Q,W,$,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new v0,E=new WeakMap,G=new Set,N,F=new WeakMap,q=new Set,M=new FinalizationRegistry((P)=>q.delete(P)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function R(P,B){return O?new OffscreenCanvas(P,B):i7("canvas")}function D(P,B,h){let e=1,r=s6(P);if(r.width>h||r.height>h)e=h/Math.max(r.width,r.height);if(e<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z0=Math.floor(e*r.width),X0=Math.floor(e*r.height);if(N===void 0)N=R(Z0,X0);let m=B?R(Z0,X0):N;return m.width=Z0,m.height=X0,m.getContext("2d").drawImage(P,0,0,Z0,X0),C0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+Z0+"x"+X0+")."),m}else{if("data"in P)C0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return P}return P}function C(P){return P.generateMipmaps}function V(P){J.generateMipmap(P)}function _(P){if(P.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function I(P,B,h,e,r,Z0=!1){if(P!==null){if(J[P]!==void 0)return J[P];C0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X0;if(e){if(X0=Q.get("EXT_texture_norm16"),!X0)C0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let m=B;if(B===J.RED){if(h===J.FLOAT)m=J.R32F;if(h===J.HALF_FLOAT)m=J.R16F;if(h===J.UNSIGNED_BYTE)m=J.R8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.R16_EXT;if(h===J.SHORT&&X0)m=X0.R16_SNORM_EXT}if(B===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.R8UI;if(h===J.UNSIGNED_SHORT)m=J.R16UI;if(h===J.UNSIGNED_INT)m=J.R32UI;if(h===J.BYTE)m=J.R8I;if(h===J.SHORT)m=J.R16I;if(h===J.INT)m=J.R32I}if(B===J.RG){if(h===J.FLOAT)m=J.RG32F;if(h===J.HALF_FLOAT)m=J.RG16F;if(h===J.UNSIGNED_BYTE)m=J.RG8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.RG16_EXT;if(h===J.SHORT&&X0)m=X0.RG16_SNORM_EXT}if(B===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RG8UI;if(h===J.UNSIGNED_SHORT)m=J.RG16UI;if(h===J.UNSIGNED_INT)m=J.RG32UI;if(h===J.BYTE)m=J.RG8I;if(h===J.SHORT)m=J.RG16I;if(h===J.INT)m=J.RG32I}if(B===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RGB8UI;if(h===J.UNSIGNED_SHORT)m=J.RGB16UI;if(h===J.UNSIGNED_INT)m=J.RGB32UI;if(h===J.BYTE)m=J.RGB8I;if(h===J.SHORT)m=J.RGB16I;if(h===J.INT)m=J.RGB32I}if(B===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(h===J.UNSIGNED_INT)m=J.RGBA32UI;if(h===J.BYTE)m=J.RGBA8I;if(h===J.SHORT)m=J.RGBA16I;if(h===J.INT)m=J.RGBA32I}if(B===J.RGB){if(h===J.UNSIGNED_SHORT&&X0)m=X0.RGB16_EXT;if(h===J.SHORT&&X0)m=X0.RGB16_SNORM_EXT;if(h===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(B===J.RGBA){let s=Z0?F4:d0.getTransfer(r);if(h===J.FLOAT)m=J.RGBA32F;if(h===J.HALF_FLOAT)m=J.RGBA16F;if(h===J.UNSIGNED_BYTE)m=s===L6?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT&&X0)m=X0.RGBA16_EXT;if(h===J.SHORT&&X0)m=X0.RGBA16_SNORM_EXT;if(h===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function L(P,B){let h;if(P){if(B===null||B===n2||B===L7)h=J.DEPTH24_STENCIL8;else if(B===w2)h=J.DEPTH32F_STENCIL8;else if(B===m8)h=J.DEPTH24_STENCIL8,C0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===n2||B===L7)h=J.DEPTH_COMPONENT24;else if(B===w2)h=J.DEPTH_COMPONENT32F;else if(B===m8)h=J.DEPTH_COMPONENT16;return h}function z(P,B){if(C(P)===!0||P.isFramebufferTexture&&P.minFilter!==i5&&P.minFilter!==J5)return Math.log2(Math.max(B.width,B.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return B.mipmaps.length;else return 1}function T(P){let B=new WeakRef(P);$.get(P).__ref=B,q.add(B),M.register(P,B,B)}function p(P){let B=$.get(P).__ref;if(B===void 0)return;q.delete(B),M.unregister(B)}function j(P){o(P.target)}function g(P){A(P.target)}function o(P){if(P.removeEventListener("dispose",j),p(P),a(P),P.isVideoTexture)E.delete(P);if(P.isHTMLTexture)G.delete(P)}function A(P){P.removeEventListener("dispose",g),p(P),K0(P)}function c(){for(let P of q){let B=P.deref();if(B===void 0)continue;if(B.isRenderTarget===!0)A(B);else o(B)}q.clear(),G.clear()}function a(P){let B=$.get(P);if(B.__webglInit===void 0)return;let h=P.source,e=F.get(h);if(e){let r=e[B.__cacheKey];if(r.usedTimes--,r.usedTimes===0)b(P);if(Object.keys(e).length===0)F.delete(h)}$.remove(P)}function b(P){let B=$.get(P);J.deleteTexture(B.__webglTexture);let h=P.source,e=F.get(h);delete e[B.__cacheKey],H.memory.textures--}function K0(P){let B=$.get(P);if(B.__depthDisposeCallback)B.__depthDisposeCallback();let h=P.depthTexture;if(h&&h.renderTarget===P)o(h);if(P.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(B.__webglFramebuffer[r]))for(let Z0=0;Z0<B.__webglFramebuffer[r].length;Z0++)J.deleteFramebuffer(B.__webglFramebuffer[r][Z0]);else J.deleteFramebuffer(B.__webglFramebuffer[r]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[r])}else{if(Array.isArray(B.__webglFramebuffer))for(let r=0;r<B.__webglFramebuffer.length;r++)J.deleteFramebuffer(B.__webglFramebuffer[r]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let r=0;r<B.__webglColorRenderbuffer.length;r++)if(B.__webglColorRenderbuffer[r])J.deleteRenderbuffer(B.__webglColorRenderbuffer[r])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let e=P.textures;for(let r=0,Z0=e.length;r<Z0;r++){let X0=$.get(e[r]);if(X0.__webglTexture)J.deleteTexture(X0.__webglTexture),H.memory.textures--;$.remove(e[r])}$.remove(P)}let u=0;function t(){u=0}function W0(){return u}function k0(P){u=P}function i(){let P=u;if(P>=Z.maxTextures)C0("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+Z.maxTextures);return u+=1,P}function Q0(P){let B=[];return B.push(P.wrapS),B.push(P.wrapT),B.push(P.wrapR||0),B.push(P.magFilter),B.push(P.minFilter),B.push(P.anisotropy),B.push(P.internalFormat),B.push(P.format),B.push(P.type),B.push(P.generateMipmaps),B.push(P.mipmapsAutoUpdate),B.push(P.premultiplyAlpha),B.push(P.flipY),B.push(P.unpackAlignment),B.push(P.colorSpace),B.join()}function D0(P,B){let h=$.get(P);if(P.isVideoTexture)j0(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&h.__version!==P.version){let e=P.image;if(e===null)C0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)C0("WebGLRenderer: Texture marked for update but image is incomplete");else{N5(h,P,B);return}}else if(P.isExternalTexture)h.__webglTexture=P.sourceTexture?P.sourceTexture:null;W.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+B)}function w0(P,B){let h=$.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&h.__version!==P.version){N5(h,P,B);return}else if(P.isExternalTexture)h.__webglTexture=P.sourceTexture?P.sourceTexture:null;W.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+B)}function S0(P,B){let h=$.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&h.__version!==P.version){N5(h,P,B);return}W.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+B)}function B0(P,B){let h=$.get(P);if(P.version>0&&h.__version!==P.version){k5(h,P,B);return}W.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+B)}let H6={[Z2]:J.REPEAT,[Q8]:J.CLAMP_TO_EDGE,[s1]:J.MIRRORED_REPEAT},c0={[i5]:J.NEAREST,[i1]:J.NEAREST_MIPMAP_NEAREST,[R7]:J.NEAREST_MIPMAP_LINEAR,[J5]:J.LINEAR,[W8]:J.LINEAR_MIPMAP_NEAREST,[o5]:J.LINEAR_MIPMAP_LINEAR},b0={[EW]:J.NEVER,[R4]:J.ALWAYS,[GW]:J.LESS,[q4]:J.LEQUAL,[NW]:J.EQUAL,[O4]:J.GEQUAL,[FW]:J.GREATER,[qW]:J.NOTEQUAL};function k6(P,B){if(B.type===w2&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===J5||B.magFilter===W8||B.magFilter===R7||B.magFilter===o5||B.minFilter===J5||B.minFilter===W8||B.minFilter===R7||B.minFilter===o5))C0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(P,J.TEXTURE_WRAP_S,H6[B.wrapS]),J.texParameteri(P,J.TEXTURE_WRAP_T,H6[B.wrapT]),P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texParameteri(P,J.TEXTURE_WRAP_R,H6[B.wrapR]);if(J.texParameteri(P,J.TEXTURE_MAG_FILTER,c0[B.magFilter]),J.texParameteri(P,J.TEXTURE_MIN_FILTER,c0[B.minFilter]),B.compareFunction)J.texParameteri(P,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(P,J.TEXTURE_COMPARE_FUNC,b0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===i5)return;if(B.minFilter!==R7&&B.minFilter!==o5)return;if(B.type===w2&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||$.get(B).__currentAnisotropy){let h=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(P,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,Z.getMaxAnisotropy())),$.get(B).__currentAnisotropy=B.anisotropy}}}function a0(P,B){let h=!1;if(P.__webglInit===void 0)P.__webglInit=!0,B.addEventListener("dispose",j),T(B);let e=B.source,r=F.get(e);if(r===void 0)r={},F.set(e,r);let Z0=Q0(B);if(Z0!==P.__cacheKey){if(r[Z0]===void 0)r[Z0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,h=!0;r[Z0].usedTimes++;let X0=r[P.__cacheKey];if(X0!==void 0){if(r[P.__cacheKey].usedTimes--,X0.usedTimes===0)b(B)}P.__cacheKey=Z0,P.__webglTexture=r[Z0].texture}return h}function A6(P,B,h){return Math.floor(Math.floor(P/h)/B)}function w6(P,B,h,e){let Z0=P.updateRanges;if(Z0.length===0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,B.width,B.height,h,e,B.data);else{Z0.sort((w,n)=>w.start-n.start);let X0=0;for(let w=1;w<Z0.length;w++){let n=Z0[X0],d=Z0[w],J0=n.start+n.count,$0=A6(d.start,B.width,4),E0=A6(n.start,B.width,4);if(d.start<=J0+1&&$0===E0&&A6(d.start+d.count-1,B.width,4)===$0)n.count=Math.max(n.count,d.start+d.count-n.start);else++X0,Z0[X0]=d}Z0.length=X0+1;let m=W.getParameter(J.UNPACK_ROW_LENGTH),s=W.getParameter(J.UNPACK_SKIP_PIXELS),H0=W.getParameter(J.UNPACK_SKIP_ROWS);W.pixelStorei(J.UNPACK_ROW_LENGTH,B.width);for(let w=0,n=Z0.length;w<n;w++){let d=Z0[w],J0=Math.floor(d.start/4),$0=Math.ceil(d.count/4),E0=J0%B.width,P0=Math.floor(J0/B.width),z0=$0,F0=1;W.pixelStorei(J.UNPACK_SKIP_PIXELS,E0),W.pixelStorei(J.UNPACK_SKIP_ROWS,P0),W.texSubImage2D(J.TEXTURE_2D,0,E0,P0,z0,1,h,e,B.data)}P.clearUpdateRanges(),W.pixelStorei(J.UNPACK_ROW_LENGTH,m),W.pixelStorei(J.UNPACK_SKIP_PIXELS,s),W.pixelStorei(J.UNPACK_SKIP_ROWS,H0)}}function N5(P,B,h){let e=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)e=J.TEXTURE_3D;let r=a0(P,B),Z0=B.source;W.bindTexture(e,P.__webglTexture,J.TEXTURE0+h);let X0=$.get(Z0);if(Z0.version!==X0.__version||r===!0){if(W.activeTexture(J.TEXTURE0+h),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let F0=d0.getPrimaries(d0.workingColorSpace),A0=B.colorSpace===V7?null:d0.getPrimaries(B.colorSpace),g0=B.colorSpace===V7||F0===A0?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,g0)}W.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment);let s=D(B.image,!1,Z.maxTextureSize);s=f0(B,s);let H0=K.convert(B.format,B.colorSpace),w=K.convert(B.type),n=I(B.internalFormat,H0,w,B.normalized,B.colorSpace,B.isVideoTexture);k6(e,B);let d,J0=B.mipmaps,$0=B.isVideoTexture!==!0,E0=X0.__version===void 0||r===!0,P0=Z0.dataReady,z0=z(B,s);if(B.isDepthTexture){if(n=L(B.format===s2,B.type),E0)if($0)W.texStorage2D(J.TEXTURE_2D,1,n,s.width,s.height);else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,w,null)}else if(B.isDataTexture)if(J0.length>0){if($0&&E0)W.texStorage2D(J.TEXTURE_2D,z0,n,J0[0].width,J0[0].height);for(let F0=0,A0=J0.length;F0<A0;F0++)if(d=J0[F0],$0){if(P0)W.texSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,w,d.data)}else W.texImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,H0,w,d.data);B.generateMipmaps=!1}else if($0){if(E0)W.texStorage2D(J.TEXTURE_2D,z0,n,s.width,s.height);if(P0)w6(B,s,H0,w)}else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,w,s.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if($0&&E0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,n,J0[0].width,J0[0].height,s.depth);for(let F0=0,A0=J0.length;F0<A0;F0++)if(d=J0[F0],B.format!==T2)if(H0!==null)if($0){if(P0)if(B.layerUpdates.size>0){let g0=m4(d.width,d.height,B.format,B.type);for(let q0 of B.layerUpdates){let E6=d.data.subarray(q0*g0/d.data.BYTES_PER_ELEMENT,(q0+1)*g0/d.data.BYTES_PER_ELEMENT);W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,q0,d.width,d.height,1,H0,E6)}}else W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,d.width,d.height,s.depth,H0,d.data)}else W.compressedTexImage3D(J.TEXTURE_2D_ARRAY,F0,n,d.width,d.height,s.depth,0,d.data,0,0);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(P0)W.texSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,d.width,d.height,s.depth,H0,w,d.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,F0,n,d.width,d.height,s.depth,0,H0,w,d.data);if(B.layerUpdates.size>0)B.clearLayerUpdates()}else{if($0&&E0)W.texStorage2D(J.TEXTURE_2D,z0,n,J0[0].width,J0[0].height);for(let F0=0,A0=J0.length;F0<A0;F0++)if(d=J0[F0],B.format!==T2)if(H0!==null)if($0){if(P0)W.compressedTexSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,d.data)}else W.compressedTexImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,d.data);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(P0)W.texSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,w,d.data)}else W.texImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,H0,w,d.data)}else if(B.isDataArrayTexture)if($0){if(E0)W.texStorage3D(J.TEXTURE_2D_ARRAY,z0,n,s.width,s.height,s.depth);if(P0)if(B.layerUpdates.size>0){let F0=m4(s.width,s.height,B.format,B.type);for(let A0 of B.layerUpdates){let g0=s.data.subarray(A0*F0/s.data.BYTES_PER_ELEMENT,(A0+1)*F0/s.data.BYTES_PER_ELEMENT);W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,A0,s.width,s.height,1,H0,w,g0)}B.clearLayerUpdates()}else W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,H0,w,s.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,0,n,s.width,s.height,s.depth,0,H0,w,s.data);else if(B.isData3DTexture)if($0){if(E0)W.texStorage3D(J.TEXTURE_3D,z0,n,s.width,s.height,s.depth);if(P0)W.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,H0,w,s.data)}else W.texImage3D(J.TEXTURE_3D,0,n,s.width,s.height,s.depth,0,H0,w,s.data);else if(B.isFramebufferTexture){if(E0)if($0)W.texStorage2D(J.TEXTURE_2D,z0,n,s.width,s.height);else{let{width:F0,height:A0}=s;for(let g0=0;g0<z0;g0++)W.texImage2D(J.TEXTURE_2D,g0,n,F0,A0,0,H0,w,null),F0>>=1,A0>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in J){let F0=J.canvas;if(!F0.hasAttribute("layoutsubtree"))F0.setAttribute("layoutsubtree","true");if(s.parentNode!==F0){F0.appendChild(s),G.add(B),F0.onpaint=(A0)=>{let g0=A0.changedElements;for(let q0 of G)if(g0.includes(q0.image))q0.needsUpdate=!0},F0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,s);else{let{RGBA:g0,RGBA:q0,UNSIGNED_BYTE:E6}=J;J.texElementImage2D(J.TEXTURE_2D,0,g0,q0,E6,s)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if($0&&E0){let F0=s6(J0[0]);W.texStorage2D(J.TEXTURE_2D,z0,n,F0.width,F0.height)}for(let F0=0,A0=J0.length;F0<A0;F0++)if(d=J0[F0],$0){if(P0)W.texSubImage2D(J.TEXTURE_2D,F0,0,0,H0,w,d)}else W.texImage2D(J.TEXTURE_2D,F0,n,H0,w,d);B.generateMipmaps=!1}else if($0){if(E0){let F0=s6(s);W.texStorage2D(J.TEXTURE_2D,z0,n,F0.width,F0.height)}if(P0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,H0,w,s)}else W.texImage2D(J.TEXTURE_2D,0,n,H0,w,s);if(C(B)&&B.mipmapsAutoUpdate===!0)V(e);if(X0.__version=Z0.version,B.onUpdate)B.onUpdate(B)}P.__version=B.version}function k5(P,B,h){if(B.image.length!==6)return;let e=a0(P,B),r=B.source;W.bindTexture(J.TEXTURE_CUBE_MAP,P.__webglTexture,J.TEXTURE0+h);let Z0=$.get(r);if(r.version!==Z0.__version||e===!0){W.activeTexture(J.TEXTURE0+h);let X0=d0.getPrimaries(d0.workingColorSpace),m=B.colorSpace===V7?null:d0.getPrimaries(B.colorSpace),s=B.colorSpace===V7||X0===m?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),W.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let H0=B.isCompressedTexture||B.image[0].isCompressedTexture,w=B.image[0]&&B.image[0].isDataTexture,n=[];for(let q0=0;q0<6;q0++){if(!H0&&!w)n[q0]=D(B.image[q0],!0,Z.maxCubemapSize);else n[q0]=w?B.image[q0].image:B.image[q0];n[q0]=f0(B,n[q0])}let d=n[0],J0=K.convert(B.format,B.colorSpace),$0=K.convert(B.type),E0=I(B.internalFormat,J0,$0,B.normalized,B.colorSpace),P0=B.isVideoTexture!==!0,z0=Z0.__version===void 0||e===!0,F0=r.dataReady,A0=z(B,d);k6(J.TEXTURE_CUBE_MAP,B);let g0;if(B.isDepthTexture){if(E0=L(B.format===s2,B.type),z0)if(P0)W.texStorage2D(J.TEXTURE_CUBE_MAP,1,E0,d.width,d.height);else for(let q0=0;q0<6;q0++)W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,E0,d.width,d.height,0,J0,$0,null)}else if(H0){if(P0&&z0)W.texStorage2D(J.TEXTURE_CUBE_MAP,A0,E0,d.width,d.height);for(let q0=0;q0<6;q0++){g0=n[q0].mipmaps;for(let E6=0;E6<g0.length;E6++){let x6=g0[E6];if(B.format!==T2)if(J0!==null)if(P0){if(F0)W.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6,0,0,x6.width,x6.height,J0,x6.data)}else W.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6,E0,x6.width,x6.height,0,x6.data);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(P0){if(F0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6,0,0,x6.width,x6.height,J0,$0,x6.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6,E0,x6.width,x6.height,0,J0,$0,x6.data)}}}else{if(g0=B.mipmaps,P0&&z0){if(g0.length>0)A0++;let q0=s6(n[0]);W.texStorage2D(J.TEXTURE_CUBE_MAP,A0,E0,q0.width,q0.height)}for(let q0=0;q0<6;q0++)if(w){if(P0){if(F0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,n[q0].width,n[q0].height,J0,$0,n[q0].data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,E0,n[q0].width,n[q0].height,0,J0,$0,n[q0].data);for(let E6=0;E6<g0.length;E6++){let V2=g0[E6].image[q0].image;if(P0){if(F0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6+1,0,0,V2.width,V2.height,J0,$0,V2.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6+1,E0,V2.width,V2.height,0,J0,$0,V2.data)}}else{if(P0){if(F0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,0,0,J0,$0,n[q0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,0,E0,J0,$0,n[q0]);for(let E6=0;E6<g0.length;E6++){let x6=g0[E6];if(P0){if(F0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6+1,0,0,J0,$0,x6.image[q0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+q0,E6+1,E0,J0,$0,x6.image[q0])}}}if(C(B)&&B.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(Z0.__version=r.version,B.onUpdate)B.onUpdate(B)}P.__version=B.version}function T6(P,B,h,e,r,Z0){let X0=K.convert(h.format,h.colorSpace),m=K.convert(h.type),s=I(h.internalFormat,X0,m,h.normalized,h.colorSpace),H0=$.get(B),w=$.get(h);if(w.__renderTarget=B,!H0.__hasExternalTextures){let n=Math.max(1,B.width>>Z0),d=Math.max(1,B.height>>Z0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)W.texImage3D(r,Z0,s,n,d,B.depth,0,X0,m,null);else W.texImage2D(r,Z0,s,n,d,0,X0,m,null)}if(W.bindFramebuffer(J.FRAMEBUFFER,P),V6(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,r,w.__webglTexture,0,G0(B));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,r,w.__webglTexture,Z0);W.bindFramebuffer(J.FRAMEBUFFER,null)}function n6(P,B,h){if(J.bindRenderbuffer(J.RENDERBUFFER,P),B.depthBuffer){let e=B.depthTexture,r=e&&e.isDepthTexture?e.type:null,Z0=L(B.stencilBuffer,r),X0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(V6(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(B),Z0,B.width,B.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(B),Z0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,X0,J.RENDERBUFFER,P)}else{let e=B.textures;for(let r=0;r<e.length;r++){let Z0=e[r],X0=K.convert(Z0.format,Z0.colorSpace),m=K.convert(Z0.type),s=I(Z0.internalFormat,X0,m,Z0.normalized,Z0.colorSpace);if(V6(B))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(B),s,B.width,B.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(B),s,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,s,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function F5(P,B,h){let e=B.isWebGLCubeRenderTarget===!0;if(W.bindFramebuffer(J.FRAMEBUFFER,P),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=$.get(B.depthTexture);r.__renderTarget=B;let Z0=e?B.depthTexture.image[0]:B.depthTexture.image;if(!r.__webglTexture||Z0.width!==B.width||Z0.height!==B.height)Z0.width=B.width,Z0.height=B.height,B.depthTexture.needsUpdate=!0;if(e)B0(B.depthTexture,0);else D0(B.depthTexture,0);let X0=r.__webglTexture,m=G0(B),s=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+h:J.TEXTURE_2D,H0=B.depthTexture.format===s2?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B.depthTexture.format===$8)if(V6(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,X0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,X0,0);else if(B.depthTexture.format===s2)if(V6(B))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,X0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,X0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q5(P){let B=$.get(P),h=P.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==P.depthTexture){let e=P.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(e){let r=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,e.removeEventListener("dispose",r)};e.addEventListener("dispose",r),B.__depthDisposeCallback=r}B.__boundDepthTexture=e}if(P.depthTexture&&!B.__autoAllocateDepthBuffer)if(h)for(let e=0;e<6;e++)F5(B.__webglFramebuffer[e],P,e);else if(P.texture.mipmaps.length>0)F5(B.__webglFramebuffer[0],P,0);else F5(B.__webglFramebuffer,P,0);else if(h){B.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(W.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[e]),B.__webglDepthbuffer[e]===void 0)B.__webglDepthbuffer[e]=J.createRenderbuffer(),n6(B.__webglDepthbuffer[e],P,!1);else{let r=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=B.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}else{if(P.texture.mipmaps.length>0)W.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[0]);else W.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer);if(B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),n6(B.__webglDepthbuffer,P,!1);else{let r=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}W.bindFramebuffer(J.FRAMEBUFFER,null)}function m5(P,B,h){let e=$.get(P);if(B!==void 0)T6(e.__webglFramebuffer,P,P.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)q5(P)}function y(P){let B=P.texture,h=$.get(P),e=$.get(B);P.addEventListener("dispose",g),T(P);let r=P.textures,Z0=P.isWebGLCubeRenderTarget===!0,X0=r.length>1;if(!X0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=B.version,H.memory.textures++}if(Z0){h.__webglFramebuffer=[];for(let m=0;m<6;m++)if(B.mipmaps.length>0){h.__webglFramebuffer[m]=[];for(let s=0;s<B.mipmaps.length;s++)h.__webglFramebuffer[m][s]=J.createFramebuffer()}else h.__webglFramebuffer[m]=J.createFramebuffer()}else{if(B.mipmaps.length>0){h.__webglFramebuffer=[];for(let m=0;m<B.mipmaps.length;m++)h.__webglFramebuffer[m]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(X0)for(let m=0,s=r.length;m<s;m++){let H0=$.get(r[m]);if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture(),H.memory.textures++}if(P.samples>0&&V6(P)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],W.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let m=0;m<r.length;m++){let s=r[m];h.__webglColorRenderbuffer[m]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[m]);let H0=K.convert(s.format,s.colorSpace),w=K.convert(s.type),n=I(s.internalFormat,H0,w,s.normalized,s.colorSpace,P.isXRRenderTarget===!0),d=G0(P);J.renderbufferStorageMultisample(J.RENDERBUFFER,d,n,P.width,P.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+m,J.RENDERBUFFER,h.__webglColorRenderbuffer[m])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),P.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),n6(h.__webglDepthRenderbuffer,P,!0);W.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Z0){W.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),k6(J.TEXTURE_CUBE_MAP,B);for(let m=0;m<6;m++)if(B.mipmaps.length>0)for(let s=0;s<B.mipmaps.length;s++)T6(h.__webglFramebuffer[m][s],P,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,s);else T6(h.__webglFramebuffer[m],P,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,0);if(C(B))V(J.TEXTURE_CUBE_MAP);else if(B.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,B.mipmaps.length-1);W.unbindTexture()}else if(X0){for(let m=0,s=r.length;m<s;m++){let H0=r[m],w=$.get(H0),n=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)n=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(n,w.__webglTexture),k6(n,H0),T6(h.__webglFramebuffer,P,H0,J.COLOR_ATTACHMENT0+m,n,0),C(H0))V(n)}W.unbindTexture()}else{let m=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)m=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(m,e.__webglTexture),k6(m,B),B.mipmaps.length>0)for(let s=0;s<B.mipmaps.length;s++)T6(h.__webglFramebuffer[s],P,B,J.COLOR_ATTACHMENT0,m,s);else T6(h.__webglFramebuffer,P,B,J.COLOR_ATTACHMENT0,m,0);if(C(B))V(m);else if(B.mipmaps.length>0)J.texParameteri(m,J.TEXTURE_MAX_LEVEL,B.mipmaps.length-1);W.unbindTexture()}if(P.depthBuffer)q5(P)}function d5(P){let B=P.textures;for(let h=0,e=B.length;h<e;h++){let r=B[h];if(C(r)&&r.mipmapsAutoUpdate===!0){let Z0=_(P),X0=$.get(r).__webglTexture;W.bindTexture(Z0,X0),V(Z0),W.unbindTexture()}}}let U6=[];function f6(P){if(P.samples>0){if(V6(P)===!1){let{textures:B,width:h,height:e}=P,r=J.COLOR_BUFFER_BIT,Z0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=$.get(P),m=B.length>1;if(m)for(let H0=0;H0<B.length;H0++)W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,null),W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,null,0);if(W.bindFramebuffer(J.READ_FRAMEBUFFER,X0.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer[0]);else W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglFramebuffer);for(let H0=0;H0<B.length;H0++){if(P.resolveDepthBuffer){if(P.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(m){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[H0]);let w=$.get(B[H0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,w,0)}if(J.blitFramebuffer(0,0,h,e,0,0,h,e,r,J.NEAREST),X===!0){if(U6.length=0,U6.push(J.COLOR_ATTACHMENT0+H0),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)U6.push(Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,U6)}}if(W.bindFramebuffer(J.READ_FRAMEBUFFER,null),W.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),m)for(let H0=0;H0<B.length;H0++){W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,X0.__webglColorRenderbuffer[H0]);let w=$.get(B[H0]).__webglTexture;W.bindFramebuffer(J.FRAMEBUFFER,X0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,w,0)}W.bindFramebuffer(J.DRAW_FRAMEBUFFER,X0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&X){let B=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function G0(P){return Math.min(Z.maxSamples,P.samples)}function V6(P){let B=$.get(P);return P.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function j0(P){let B=H.render.frame;if(E.get(P)!==B)E.set(P,B),P.update()}function f0(P,B){let{colorSpace:h,format:e,type:r}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return B;if(h!==A5&&h!==V7)if(d0.getTransfer(h)===L6){if(e!==T2||r!==P5)C0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else y0("WebGLTextures: Unsupported texture color space:",h);return B}function s6(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)U.width=P.naturalWidth||P.width,U.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)U.width=P.displayWidth,U.height=P.displayHeight;else U.width=P.width,U.height=P.height;return U}this.allocateTextureUnit=i,this.resetTextureUnits=t,this.getTextureUnits=W0,this.setTextureUnits=k0,this.setTexture2D=D0,this.setTexture2DArray=w0,this.setTexture3D=S0,this.setTextureCube=B0,this.rebindTextures=m5,this.setupRenderTarget=y,this.updateRenderTargetMipmap=d5,this.updateMultisampleRenderTarget=f6,this.setupDepthRenderbuffer=q5,this.setupFrameBufferTexture=T6,this.useMultisampledRTT=V6,this.dispose=c}function OE(J,Q){function W($,Z=V7){let K,H=d0.getTransfer(Z);if($===P5)return J.UNSIGNED_BYTE;if($===w3)return J.UNSIGNED_SHORT_4_4_4_4;if($===T3)return J.UNSIGNED_SHORT_5_5_5_1;if($===ZW)return J.UNSIGNED_INT_5_9_9_9_REV;if($===KW)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===WW)return J.BYTE;if($===$W)return J.SHORT;if($===m8)return J.UNSIGNED_SHORT;if($===A3)return J.INT;if($===n2)return J.UNSIGNED_INT;if($===w2)return J.FLOAT;if($===b5)return J.HALF_FLOAT;if($===HW)return J.ALPHA;if($===YW)return J.RGB;if($===T2)return J.RGBA;if($===$8)return J.DEPTH_COMPONENT;if($===s2)return J.DEPTH_STENCIL;if($===XW)return J.RED;if($===S3)return J.RED_INTEGER;if($===M7)return J.RG;if($===j3)return J.RG_INTEGER;if($===v3)return J.RGBA_INTEGER;if($===o1||$===a1||$===r1||$===t1)if(H===L6)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if($===o1)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===a1)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===r1)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===t1)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if($===o1)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===a1)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===r1)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===t1)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===y3||$===h3||$===f3||$===x3)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if($===y3)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===h3)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===f3)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===x3)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===b3||$===g3||$===p3||$===l3||$===m3||$===e1||$===d3)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if($===b3||$===g3)return H===L6?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if($===p3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if($===l3)return K.COMPRESSED_R11_EAC;if($===m3)return K.COMPRESSED_SIGNED_R11_EAC;if($===e1)return K.COMPRESSED_RG11_EAC;if($===d3)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===u3||$===c3||$===n3||$===s3||$===i3||$===o3||$===a3||$===r3||$===t3||$===e3||$===J4||$===Q4||$===W4||$===$4)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if($===u3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===c3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===n3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===s3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===i3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===o3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===a3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===r3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===t3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===e3)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===J4)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===Q4)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===W4)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===$4)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===Z4||$===K4||$===H4)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if($===Z4)return H===L6?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===K4)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===H4)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===Y4||$===X4||$===J9||$===U4)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if($===Y4)return K.COMPRESSED_RED_RGTC1_EXT;if($===X4)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===J9)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===U4)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===L7)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:W}}var RE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LE=`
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

}`;class N${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let W=new q9(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=W}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,W=new V5({vertexShader:RE,fragmentShader:LE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new l6(new T5(20,20),W)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F$ extends K2{constructor(J,Q){super();let W=this,$=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,E=null,G=null,N=null,F=null,q=typeof XRWebGLBinding<"u",M=new N$,O={},R=Q.getContextAttributes(),D=null,C=null,V=[],_=[],I=new v0,L=null,z=null,T=new p6;T.viewport=new G6;let p=new p6;p.viewport=new G6;let j=[T,p],g=new x4,o=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Q0=V[i];if(Q0===void 0)Q0=new c8,V[i]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(i){let Q0=V[i];if(Q0===void 0)Q0=new c8,V[i]=Q0;return Q0.getGripSpace()},this.getHand=function(i){let Q0=V[i];if(Q0===void 0)Q0=new c8,V[i]=Q0;return Q0.getHandSpace()};function c(i){let Q0=_.indexOf(i.inputSource);if(Q0===-1)return;let D0=V[Q0];if(D0!==void 0)D0.update(i.inputSource,i.frame,X||K),D0.dispatchEvent({type:i.type,data:i.inputSource})}function a(){$.removeEventListener("select",c),$.removeEventListener("selectstart",c),$.removeEventListener("selectend",c),$.removeEventListener("squeeze",c),$.removeEventListener("squeezestart",c),$.removeEventListener("squeezeend",c),$.removeEventListener("end",a),$.removeEventListener("inputsourceschange",b);for(let i=0;i<V.length;i++){let Q0=_[i];if(Q0===null)continue;_[i]=null,V[i].disconnect(Q0)}o=null,A=null,M.reset();for(let i in O)delete O[i];if(J.setRenderTarget(D),N=null,G=null,E=null,$=null,C=null,k0.stop(),W.isPresenting=!1,J.setPixelRatio(L),J.setSize(I.width,I.height,!1),z!==null){let i=z.camera;i.fov=z.fov,i.zoom=z.zoom,i.updateProjectionMatrix(),z=null}W.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,W.isPresenting===!0)C0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(H=i,W.isPresenting===!0)C0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(i){X=i},this.getBaseLayer=function(){return G!==null?G:N},this.getBinding=function(){if(E===null&&q)E=new XRWebGLBinding($,Q);return E},this.getFrame=function(){return F},this.getSession=function(){return $},this.setSession=async function(i){if($=i,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",c),$.addEventListener("selectstart",c),$.addEventListener("selectend",c),$.addEventListener("squeeze",c),$.addEventListener("squeezestart",c),$.addEventListener("squeezeend",c),$.addEventListener("end",a),$.addEventListener("inputsourceschange",b),R.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(I),!(q&&("createProjectionLayer"in XRWebGLBinding.prototype))){let D0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};N=new XRWebGLLayer($,Q,D0),$.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),C=new O5(N.framebufferWidth,N.framebufferHeight,{format:T2,type:P5,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let D0=null,w0=null,S0=null;if(R.depth)S0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,D0=R.stencil?s2:$8,w0=R.stencil?L7:n2;let B0={colorFormat:Q.RGBA8,depthFormat:S0,scaleFactor:Z};E=this.getBinding(),G=E.createProjectionLayer(B0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),C=new O5(G.textureWidth,G.textureHeight,{format:T2,type:P5,depthTexture:new X2(G.textureWidth,G.textureHeight,w0,void 0,void 0,void 0,void 0,void 0,void 0,D0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await $.requestReferenceSpace(H),k0.setContext($),k0.start(),W.isPresenting=!0,W.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function b(i){for(let Q0=0;Q0<i.removed.length;Q0++){let D0=i.removed[Q0],w0=_.indexOf(D0);if(w0>=0)_[w0]=null,V[w0].disconnect(D0)}for(let Q0=0;Q0<i.added.length;Q0++){let D0=i.added[Q0],w0=_.indexOf(D0);if(w0===-1){for(let B0=0;B0<V.length;B0++)if(B0>=_.length){_.push(D0),w0=B0;break}else if(_[B0]===null){_[B0]=D0,w0=B0;break}if(w0===-1)break}let S0=V[w0];if(S0)S0.connect(D0)}}function K0(i,Q0){if(Q0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Q0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if($===null)return;let{near:Q0,far:D0}=i;if(M.texture!==null){if(M.depthNear>0)Q0=M.depthNear;if(M.depthFar>0)D0=M.depthFar}if(g.near=p.near=T.near=Q0,g.far=p.far=T.far=D0,o!==g.near||A!==g.far)$.updateRenderState({depthNear:g.near,depthFar:g.far}),o=g.near,A=g.far;g.layers.mask=i.layers.mask|6,T.layers.mask=g.layers.mask&-5,p.layers.mask=g.layers.mask&-3;let w0=i.parent,S0=g.cameras;K0(g,w0);for(let B0=0;B0<S0.length;B0++)K0(S0[B0],w0);if(g.projectionMatrix.copy(T.projectionMatrix),g.projectionMatrixInverse.copy(T.projectionMatrixInverse),z===null&&i.isPerspectiveCamera)z={camera:i,fov:i.fov,zoom:i.zoom};u(i,g,w0)};function u(i,Q0,D0){if(D0===null)i.matrix.copy(Q0.matrixWorld);else i.matrix.copy(D0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Q0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Q0.projectionMatrix),i.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=N7*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(G===null&&N===null)return;return Y},this.setFoveation=function(i){if(Y=i,G!==null)G.fixedFoveation=i;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=i},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)},this.getCameraTexture=function(i){return O[i]};let t=null;function W0(i,Q0){if(U=Q0.getViewerPose(X||K),F=Q0,U!==null){let D0=U.views;if(N!==null)J.setRenderTargetFramebuffer(C,N.framebuffer),J.setRenderTarget(C);let w0=!1;if(D0.length!==g.cameras.length)g.cameras.length=0,w0=!0;for(let c0=0;c0<D0.length;c0++){let b0=D0[c0],k6=null;if(N!==null)k6=N.getViewport(b0);else{let A6=E.getViewSubImage(G,b0);if(k6=A6.viewport,c0===0)J.setRenderTargetTextures(C,A6.colorTexture,A6.depthStencilTexture),J.setRenderTarget(C)}let a0=j[c0];if(a0===void 0)a0=new p6,a0.layers.enable(c0),a0.viewport=new G6,j[c0]=a0;if(a0.matrix.fromArray(b0.transform.matrix),a0.matrix.decompose(a0.position,a0.quaternion,a0.scale),a0.projectionMatrix.fromArray(b0.projectionMatrix),a0.projectionMatrixInverse.copy(a0.projectionMatrix).invert(),a0.viewport.set(k6.x,k6.y,k6.width,k6.height),c0===0)g.matrix.copy(a0.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(w0===!0)g.cameras.push(a0)}let S0=$.enabledFeatures;if(S0&&S0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&q){E=W.getBinding();let c0=E.getDepthInformation(D0[0]);if(c0&&c0.isValid&&c0.texture)M.init(c0,$.renderState)}if(S0&&S0.includes("camera-access")&&q){J.state.unbindTexture(),E=W.getBinding();for(let c0=0;c0<D0.length;c0++){let b0=D0[c0].camera;if(b0){let k6=O[b0];if(!k6)k6=new q9,O[b0]=k6;let a0=E.getCameraImage(b0);k6.sourceTexture=a0}}}}for(let D0=0;D0<V.length;D0++){let w0=_[D0],S0=V[D0];if(w0!==null&&S0!==void 0)S0.update(w0,Q0,X||K)}if(t)t(i,Q0);if(Q0.detectedPlanes)W.dispatchEvent({type:"planesdetected",data:Q0});F=null}let k0=new rW;k0.setAnimationLoop(W0),this.setAnimationLoop=function(i){t=i},this.dispose=function(){}}}var ME=new T0,q$=new h0;q$.set(-1,0,0,0,1,0,0,0,1);function VE(J,Q){function W(O,R){if(O.matrixAutoUpdate===!0)O.updateMatrix();R.value.copy(O.matrix)}function $(O,R){if(R.color.getRGB(O.fogColor.value,I4(J)),R.isFog)O.fogNear.value=R.near,O.fogFar.value=R.far;else if(R.isFogExp2)O.fogDensity.value=R.density}function Z(O,R,D,C,V){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(O,R);else if(R.isMeshLambertMaterial){if(K(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(O,R),G(O,R);else if(R.isMeshPhongMaterial){if(K(O,R),E(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(O,R),N(O,R),R.isMeshPhysicalMaterial)F(O,R,V)}else if(R.isMeshMatcapMaterial)K(O,R),q(O,R);else if(R.isMeshDepthMaterial)K(O,R);else if(R.isMeshDistanceMaterial)K(O,R),M(O,R);else if(R.isMeshNormalMaterial)K(O,R);else if(R.isLineBasicMaterial){if(H(O,R),R.isLineDashedMaterial)Y(O,R)}else if(R.isPointsMaterial)X(O,R,D,C);else if(R.isSpriteMaterial)U(O,R);else if(R.isShadowMaterial)O.color.value.copy(R.color),O.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(O,R){if(O.opacity.value=R.opacity,R.color)O.diffuse.value.copy(R.color);if(R.emissive)O.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)O.map.value=R.map,W(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,W(R.alphaMap,O.alphaMapTransform);if(R.bumpMap){if(O.bumpMap.value=R.bumpMap,W(R.bumpMap,O.bumpMapTransform),O.bumpScale.value=R.bumpScale,R.side===t6)O.bumpScale.value*=-1}if(R.normalMap){if(O.normalMap.value=R.normalMap,W(R.normalMap,O.normalMapTransform),O.normalScale.value.copy(R.normalScale),R.side===t6)O.normalScale.value.negate()}if(R.displacementMap)O.displacementMap.value=R.displacementMap,W(R.displacementMap,O.displacementMapTransform),O.displacementScale.value=R.displacementScale,O.displacementBias.value=R.displacementBias;if(R.emissiveMap)O.emissiveMap.value=R.emissiveMap,W(R.emissiveMap,O.emissiveMapTransform);if(R.specularMap)O.specularMap.value=R.specularMap,W(R.specularMap,O.specularMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest;let D=Q.get(R),C=D.envMap,V=D.envMapRotation;if(C){if(O.envMap.value=C,O.envMapRotation.value.setFromMatrix4(ME.makeRotationFromEuler(V)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(q$);O.reflectivity.value=R.reflectivity,O.ior.value=R.ior,O.refractionRatio.value=R.refractionRatio}if(R.lightMap)O.lightMap.value=R.lightMap,O.lightMapIntensity.value=R.lightMapIntensity,W(R.lightMap,O.lightMapTransform);if(R.aoMap)O.aoMap.value=R.aoMap,O.aoMapIntensity.value=R.aoMapIntensity,W(R.aoMap,O.aoMapTransform)}function H(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,R.map)O.map.value=R.map,W(R.map,O.mapTransform)}function Y(O,R){O.dashSize.value=R.dashSize,O.totalSize.value=R.dashSize+R.gapSize,O.scale.value=R.scale}function X(O,R,D,C){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.size.value=R.size*D,O.scale.value=C*0.5,R.map)O.map.value=R.map,W(R.map,O.uvTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,W(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function U(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.rotation.value=R.rotation,R.map)O.map.value=R.map,W(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,W(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function E(O,R){O.specular.value.copy(R.specular),O.shininess.value=Math.max(R.shininess,0.0001)}function G(O,R){if(R.gradientMap)O.gradientMap.value=R.gradientMap}function N(O,R){if(O.metalness.value=R.metalness,R.metalnessMap)O.metalnessMap.value=R.metalnessMap,W(R.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=R.roughness,R.roughnessMap)O.roughnessMap.value=R.roughnessMap,W(R.roughnessMap,O.roughnessMapTransform);if(R.envMap)O.envMapIntensity.value=R.envMapIntensity}function F(O,R,D){if(O.ior.value=R.ior,R.diffuseRoughness>0){if(O.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)O.diffuseRoughnessMap.value=R.diffuseRoughnessMap,W(R.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(R.sheen>0){if(O.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),O.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)O.sheenColorMap.value=R.sheenColorMap,W(R.sheenColorMap,O.sheenColorMapTransform);if(R.sheenRoughnessMap)O.sheenRoughnessMap.value=R.sheenRoughnessMap,W(R.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(O.clearcoat.value=R.clearcoat,O.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)O.clearcoatMap.value=R.clearcoatMap,W(R.clearcoatMap,O.clearcoatMapTransform);if(R.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,W(R.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(O.clearcoatNormalMap.value=R.clearcoatNormalMap,W(R.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===t6)O.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)O.dispersion.value=R.dispersion;if(R.retroreflectivity>0)O.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(O.iridescence.value=R.iridescence,O.iridescenceIOR.value=R.iridescenceIOR,O.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)O.iridescenceMap.value=R.iridescenceMap,W(R.iridescenceMap,O.iridescenceMapTransform);if(R.iridescenceThicknessMap)O.iridescenceThicknessMap.value=R.iridescenceThicknessMap,W(R.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(R.transmission>0){if(O.transmission.value=R.transmission,O.transmissionSamplerMap.value=D.texture,O.transmissionSamplerSize.value.set(D.width,D.height),R.transmissionMap)O.transmissionMap.value=R.transmissionMap,W(R.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=R.thickness,R.thicknessMap)O.thicknessMap.value=R.thicknessMap,W(R.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=R.attenuationDistance,O.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(O.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)O.anisotropyMap.value=R.anisotropyMap,W(R.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=R.specularIntensity,O.specularColor.value.copy(R.specularColor),R.specularColorMap)O.specularColorMap.value=R.specularColorMap,W(R.specularColorMap,O.specularColorMapTransform);if(R.specularIntensityMap)O.specularIntensityMap.value=R.specularIntensityMap,W(R.specularIntensityMap,O.specularIntensityMapTransform)}function q(O,R){if(R.matcap)O.matcap.value=R.matcap}function M(O,R){let D=Q.get(R).light;O.referencePosition.value.setFromMatrixPosition(D.matrixWorld),O.nearDistance.value=D.shadow.camera.near,O.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:Z}}function DE(J,Q,W,$){let Z={},K={};function H(D,C){let V=C.program;$.uniformBlockBinding(D,V,Z[D.id])}function Y(D,C){let V=Z[D.id];if(V===void 0)q(D),V=X(D),Z[D.id]=V,D.addEventListener("dispose",O);let _=C.program;$.updateUBOMapping(D,_);let I=Q.render.frame;if(K[D.id]!==I)U(D),K[D.id]=I}function X(D){let C=J.createBuffer(),V=D.__size,_=D.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,V,_),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function U(D){let C=Z[D.id],V=D.uniforms,_=D.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let I=0,L=V.length;I<L;I++){let z=V[I];if(Array.isArray(z))for(let T=0,p=z.length;T<p;T++)E(z[T],I,T,_);else E(z,I,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(D,C,V,_){if(N(D,C,V,_)===!0){let{__offset:I,value:L}=D;if(Array.isArray(L)){let z=0;for(let T=0;T<L.length;T++){let p=L[T],j=M(p,!0);G(p,D.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else G(L,D.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,I,D.__data)}}function G(D,C,V){if(typeof D==="number"||typeof D==="boolean")C[V]=D;else if(D.isMatrix3)C[V]=D.elements[0],C[V+1]=D.elements[1],C[V+2]=D.elements[2],C[V+3]=0,C[V+4]=D.elements[3],C[V+5]=D.elements[4],C[V+6]=D.elements[5],C[V+7]=0,C[V+8]=D.elements[6],C[V+9]=D.elements[7],C[V+10]=D.elements[8],C[V+11]=0;else if(ArrayBuffer.isView(D))C.set(D.subarray(0,C.length-V),V);else D.toArray(C,V)}function N(D,C,V,_){let I=D.value,L=C+"_"+V;if(Array.isArray(I)){if(_[L]===void 0)_[L]=[];let z=_[L],T=!1;for(let p=0;p<I.length;p++)if(F(I[p],z,p)===!0)T=!0;return T}return F(I,_,L)}function F(D,C,V){if(C[V]===void 0){if(typeof D==="number"||typeof D==="boolean")C[V]=D;else if(ArrayBuffer.isView(D))C[V]=D.slice();else C[V]=D.clone();return!0}else{let _=C[V];if(typeof D==="number"||typeof D==="boolean"){if(_!==D)return C[V]=D,!0}else if(ArrayBuffer.isView(D))return!0;else if(_.equals(D)===!1)return _.copy(D),!0}return!1}function q(D){let C=D.uniforms,V=0,_=16;for(let L=0,z=C.length;L<z;L++){let T=Array.isArray(C[L])?C[L]:[C[L]];for(let p=0,j=T.length;p<j;p++){let g=T[p],o=Array.isArray(g.value)?g.value:[g.value],A=Array.isArray(C[L])||Array.isArray(g.value),c=V;for(let b=0,K0=o.length;b<K0;b++){let u=o[b],t=M(u,A),W0=V%_,k0=W0%t.boundary,i=W0+k0;if(V+=k0,i!==0&&_-i<t.storage)V+=_-i;if(b===0)c=V;V+=t.storage}let a=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new a((V-c)/Float32Array.BYTES_PER_ELEMENT),g.__offset=c}}let I=V%_;if(I>0)V+=_-I;return D.__size=V,D.__cache={},this}function M(D,C){let V={boundary:0,storage:0};if(typeof D==="number"||typeof D==="boolean")V.boundary=4,V.storage=4;else if(D.isVector2)V.boundary=8,V.storage=8;else if(D.isVector3||D.isColor)V.boundary=16,V.storage=12;else if(D.isVector4)V.boundary=16,V.storage=16;else if(D.isMatrix3)V.boundary=16,V.storage=48;else if(D.isMatrix4)V.boundary=16,V.storage=64;else if(D.isTexture)C0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(D))V.boundary=16,V.storage=D.byteLength;else C0("WebGLRenderer: Unsupported uniform value type.",D);if(C===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function O(D){let C=D.target;C.removeEventListener("dispose",O),J.deleteBuffer(Z[C.id]),delete Z[C.id],delete K[C.id]}function R(){for(let D in Z)J.deleteBuffer(Z[D]);Z={},K={}}return{bind:H,update:Y,dispose:R}}var BE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E2=null;function kE(){if(E2===null)E2=new o8(BE,16,16,M7,b5),E2.name="DFG_LUT",E2.minFilter=J5,E2.magFilter=J5,E2.wrapS=Q8,E2.wrapT=Q8,E2.generateMipmaps=!1,E2.needsUpdate=!0;return E2}class n4{constructor(J={}){let{canvas:Q=OW(),context:W=null,depth:$=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:G=!1,outputBufferType:N=P5}=J;this.isWebGLRenderer=!0;let F;if(W!==null){if(typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=W.getContextAttributes().alpha}else F=K;let q=N,M=new Set([v3,j3,S3]),O=new Set([P5,n2,m8,L7,w3,T3]),R=new Uint32Array(4),D=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},V=null,_=null,I=[],L=[],z=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$2,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,p=!1,j=null,g=null,o=null,A=null;this._outputColorSpace=I5;let c=0,a=0,b=null,K0=-1,u=null,t=new G6,W0=new G6,k0=null,i=new I0(0),Q0=0,D0=Q.width,w0=Q.height,S0=1,B0=null,H6=null,c0=new G6(0,0,D0,w0),b0=new G6(0,0,D0,w0),k6=!1,a0=new F7,A6=new U9,w6=!1,N5=!1,k5=new T0,T6=new v,n6=new G6,F5={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q5=!1;function m5(){return b===null?S0:1}let y=W;function d5(k,S){return Q.getContext(k,S)}let U6,f6,G0,V6,j0,f0,s6,P,B,h,e,r,Z0,X0,m,s,H0,w,n,d,J0,$0,E0;try{let k={alpha:!0,depth:$,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${kQ}`);if(Q.addEventListener("webglcontextlost",F0,!1),Q.addEventListener("webglcontextrestored",A0,!1),Q.addEventListener("webglcontextcreationerror",g0,!1),y===null){if(y=d5("webgl2",k),y===null)if(d5("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}P0()}catch(k){throw Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",A0,!1),Q.removeEventListener("webglcontextcreationerror",g0,!1),y0("WebGLRenderer: "+k.message),k}function P0(){if(U6=new vX(y),U6.init(),J0=new OE(y,U6),f6=new kX(y,U6,J,J0),G0=new FE(y,U6),f6.reversedDepthBuffer&&G)G0.buffers.depth.setReversed(!0);g=y.createFramebuffer(),o=y.createFramebuffer(),A=y.createFramebuffer(),V6=new fX(y),j0=new eU,f0=new qE(y,U6,G0,j0,f6,J0,V6),s6=new jX(T),P=new bK(y),$0=new DX(y,P),B=new yX(y,P,V6,$0),h=new bX(y,B,P,$0,V6),w=new xX(y,f6,f0),m=new _X(j0),e=new tU(T,s6,U6,f6,$0,m),r=new VE(T,j0),Z0=new QE,X0=new YE(U6),H0=new VX(T,s6,G0,h,F,Y),s=new NE(T,h,f6),E0=new DE(y,V6,f6,G0),n=new BX(y,U6,V6),d=new hX(y,U6,V6),V6.programs=e.programs,T.capabilities=f6,T.extensions=U6,T.properties=j0,T.renderLists=Z0,T.shadowMap=s,T.state=G0,T.info=V6}if(q!==P5)z=new pX(q,Q.width,Q.height,H,$,Z);let z0=new F$(T,y);this.xr=z0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=U6.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=U6.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return S0},this.setPixelRatio=function(k){if(k===void 0)return;S0=k,this.setSize(D0,w0,!1)},this.getSize=function(k){return k.set(D0,w0)},this.setSize=function(k,S,l=!0){if(z0.isPresenting){C0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(D0=k,w0=S,Q.width=Math.floor(k*S0),Q.height=Math.floor(S*S0),l===!0)Q.style.width=k+"px",Q.style.height=S+"px";if(z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,k,S)},this.getDrawingBufferSize=function(k){return k.set(D0*S0,w0*S0).floor()},this.setDrawingBufferSize=function(k,S,l){D0=k,w0=S,S0=l,Q.width=Math.floor(k*l),Q.height=Math.floor(S*l),this.setViewport(0,0,k,S)},this.setEffects=function(k){if(q===P5){y0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let S=0;S<k.length;S++)if(k[S].isOutputPass===!0){C0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(t)},this.getViewport=function(k){return k.copy(c0)},this.setViewport=function(k,S,l,f){if(k.isVector4)c0.set(k.x,k.y,k.z,k.w);else c0.set(k,S,l,f);G0.viewport(t.copy(c0).multiplyScalar(m5()).round())},this.getScissor=function(k){return k.copy(b0)},this.setScissor=function(k,S,l,f){if(k.isVector4)b0.set(k.x,k.y,k.z,k.w);else b0.set(k,S,l,f);G0.scissor(W0.copy(b0).multiplyScalar(m5()).round())},this.getScissorTest=function(){return k6},this.setScissorTest=function(k){G0.setScissorTest(k6=k)},this.setOpaqueSort=function(k){B0=k},this.setTransparentSort=function(k){H6=k},this.getClearColor=function(k){return k.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(k=!0,S=!0,l=!0){let f=0;if(k){let x=!1;if(b!==null){let U0=b.texture.format;x=M.has(U0)}if(x){let U0=b.texture.type,R0=O.has(U0),Y0=H0.getClearColor(),O0=H0.getClearAlpha(),_0=Y0.r,x0=Y0.g,i0=Y0.b;if(R0)R[0]=_0,R[1]=x0,R[2]=i0,R[3]=O0,y.clearBufferuiv(y.COLOR,0,R);else D[0]=_0,D[1]=x0,D[2]=i0,D[3]=O0,y.clearBufferiv(y.COLOR,0,D)}else f|=y.COLOR_BUFFER_BIT}if(S)f|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)f|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(f!==0)y.clear(f)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),j=k},this.dispose=function(){Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",A0,!1),Q.removeEventListener("webglcontextcreationerror",g0,!1),H0.dispose(),Z0.dispose(),X0.dispose(),f0.dispose(),j0.dispose(),s6.dispose(),h.dispose(),B.dispose(),$0.dispose(),E0.dispose(),e.dispose(),z0.dispose(),z0.removeEventListener("sessionstart",zJ),z0.removeEventListener("sessionend",CJ),Z7.stop()};function F0(k){k.preventDefault(),g8("WebGLRenderer: Context Lost."),p=!0}function A0(){g8("WebGLRenderer: Context Restored."),p=!1;let k=V6.autoReset,S=s.enabled,l=s.autoUpdate,f=s.needsUpdate,x=s.type;P0(),V6.autoReset=k,s.enabled=S,s.autoUpdate=l,s.needsUpdate=f,s.type=x}function g0(k){y0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function q0(k){let S=k.target;S.removeEventListener("dispose",q0),E6(S)}function E6(k){x6(k),j0.remove(k)}function x6(k){let S=j0.get(k).programs;if(S!==void 0){if(S.forEach(function(l){e.releaseProgram(l)}),k.isShaderMaterial)e.releaseShaderCache(k)}}this.renderBufferDirect=function(k,S,l,f,x,U0){if(S===null)S=F5;let R0=x.isMesh&&x.matrixWorld.determinantAffine()<0,Y0=SZ(k,S,l,f,x);G0.setMaterial(f,R0);let O0=l.index,_0=1;if(f.wireframe===!0){if(O0=B.getWireframeAttribute(l),O0===void 0)return;_0=2}let x0=l.drawRange,i0=l.attributes.position,L0=x0.start*_0,o0=(x0.start+x0.count)*_0;if(U0!==null)L0=Math.max(L0,U0.start*_0),o0=Math.min(o0,(U0.start+U0.count)*_0);if(O0!==null)L0=Math.max(L0,0),o0=Math.min(o0,O0.count);else if(i0!==void 0&&i0!==null)L0=Math.max(L0,0),o0=Math.min(o0,i0.count);let S6=o0-L0;if(S6<0||S6===1/0)return;$0.setup(x,f,Y0,l,O0);let D6,O6=n;if(O0!==null)D6=P.get(O0),O6=d,O6.setIndex(D6);if(x.isMesh)if(f.wireframe===!0)G0.setLineWidth(f.wireframeLinewidth*m5()),O6.setMode(y.LINES);else O6.setMode(y.TRIANGLES);else if(x.isLine){let i6=f.linewidth;if(i6===void 0)i6=1;if(G0.setLineWidth(i6*m5()),x.isLineSegments)O6.setMode(y.LINES);else if(x.isLineLoop)O6.setMode(y.LINE_LOOP);else O6.setMode(y.LINE_STRIP)}else if(x.isPoints)O6.setMode(y.POINTS);else if(x.isSprite)O6.setMode(y.TRIANGLES);if(x.isBatchedMesh)if(!U6.get("WEBGL_multi_draw")){let{_multiDrawStarts:i6,_multiDrawCounts:M0,_multiDrawCount:$5}=x,W6=O0?P.get(O0).bytesPerElement:1,K7=j0.get(f).currentProgram.getUniforms();for(let o6=0;o6<$5;o6++)K7.setValue(y,"_gl_DrawID",o6),O6.render(i6[o6]/W6,M0[o6])}else O6.renderMultiDraw(x._multiDrawStarts,x._multiDrawCounts,x._multiDrawCount);else if(x.isInstancedMesh)O6.renderInstances(L0,S6,x.count);else if(l.isInstancedBufferGeometry){let i6=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,M0=Math.min(l.instanceCount,i6);O6.renderInstances(L0,S6,M0)}else O6.render(L0,S6)};function V2(k,S,l,f){if(j!==null&&k.isNodeMaterial)j.setObject(f,k);if(w6===!0)m.setState(k,l,!1);if(k.transparent===!0&&k.side===e6&&k.forceSinglePass===!1)k.side=t6,k.needsUpdate=!0,z8(k,S,f),k.side=c2,k.needsUpdate=!0,z8(k,S,f),k.side=e6;else z8(k,S,f)}this.compile=function(k,S,l=null){if(l===null)l=k;if(j!==null)j.renderStart(k,S,l);if(_=X0.get(l),_.init(S),L.push(_),l.traverseVisible(function(x){if(x.isLight&&x.layers.test(S.layers)){if(_.pushLight(x),x.castShadow)_.pushShadow(x)}}),k!==l)k.traverseVisible(function(x){if(x.isLight&&x.layers.test(S.layers)){if(_.pushLight(x),x.castShadow)_.pushShadow(x)}});if(_.setupLights(),j!==null)j.updateLights(_.state.lightsArray);if(N5=this.localClippingEnabled,w6=m.init(this.clippingPlanes,N5),w6===!0)m.setGlobalState(this.clippingPlanes,S);if(j!==null)s.render(_.state.shadowsArray,l,S);let f=new Set;if(k.traverse(function(x){if(!(x.isMesh||x.isPoints||x.isLine||x.isSprite))return;let U0=x.material;if(U0)if(Array.isArray(U0))for(let R0=0;R0<U0.length;R0++){let Y0=U0[R0];V2(Y0,l,S,x),f.add(Y0)}else V2(U0,l,S,x),f.add(U0)}),_=L.pop(),j!==null)j.renderEnd();return f},this.compileAsync=function(k,S,l=null){let f=this.compile(k,S,l);return new Promise((x)=>{function U0(){if(f.forEach(function(R0){let O0=j0.get(R0).currentProgram;if(O0===void 0||O0.isReady())f.delete(R0)}),f.size===0){x(k);return}setTimeout(U0,10)}if(U6.get("KHR_parallel_shader_compile")!==null)U0();else setTimeout(U0,10)})};let m9=null;function wZ(k){if(m9)m9(k)}function zJ(){Z7.stop()}function CJ(){Z7.start()}let Z7=new rW;if(Z7.setAnimationLoop(wZ),typeof self<"u")Z7.setContext(self);this.setAnimationLoop=function(k){m9=k,z0.setAnimationLoop(k),k===null?Z7.stop():Z7.start()},z0.addEventListener("sessionstart",zJ),z0.addEventListener("sessionend",CJ),this.render=function(k,S){if(S!==void 0&&S.isCamera!==!0){y0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;if(j!==null)j.renderStart(k,S);let l=z0.enabled===!0&&z0.isPresenting===!0,f=z!==null&&(b===null||l)&&z.begin(T,b);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(z0.enabled===!0&&z0.isPresenting===!0&&(z===null||z.isCompositing()===!1)){if(z0.cameraAutoUpdate===!0)z0.updateCamera(S);S=z0.getCamera()}if(k.isScene===!0)k.onBeforeRender(T,k,S,b);if(_=X0.get(k,L.length),_.init(S),_.state.textureUnits=f0.getTextureUnits(),L.push(_),k5.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera)A6.setFromArrayCamera(S);else a0.setFromProjectionMatrix(k5,V4,S.reversedDepth);if(N5=this.localClippingEnabled,w6=m.init(this.clippingPlanes,N5),V=Z0.get(k,I.length),V.init(),I.push(V),this.info.render.frame++,z0.enabled===!0&&z0.isPresenting===!0){let R0=T.xr.getDepthSensingMesh();if(R0!==null)d9(R0,S,-1/0,T.sortObjects)}if(d9(k,S,0,T.sortObjects),V.finish(),j!==null)j.updateLights(_.state.lightsArray);if(T.sortObjects===!0)V.sort(B0,H6);if(q5=z0.enabled===!1||z0.isPresenting===!1||z0.hasDepthSensing()===!1,q5)H0.addToRenderList(V,k);if(this.info.autoReset===!0)this.info.reset();if(w6===!0)m.beginShadows();let x=_.state.shadowsArray;if(s.render(x,k,S),w6===!0)m.endShadows();if((f&&z.hasRenderPass())===!1){let{opaque:R0,transmissive:Y0}=V;if(_.setupLights(),S.isArrayCamera){let O0=S.cameras;if(Y0.length>0)for(let _0=0,x0=O0.length;_0<x0;_0++){let i0=O0[_0];IJ(R0,Y0,k,i0)}if(q5)H0.render(k);for(let _0=0,x0=O0.length;_0<x0;_0++){let i0=O0[_0];PJ(V,k,i0,i0.viewport)}}else{if(Y0.length>0)IJ(R0,Y0,k,S);if(q5)H0.render(k);PJ(V,k,S)}}if(b!==null&&a===0)f0.updateMultisampleRenderTarget(b),f0.updateRenderTargetMipmap(b);if(f)z.end(T);if(k.isScene===!0)k.onAfterRender(T,k,S);if($0.resetDefaultState(),K0=-1,u=null,L.pop(),L.length>0){if(_=L[L.length-1],f0.setTextureUnits(_.state.textureUnits),w6===!0)m.setGlobalState(T.clippingPlanes,_.state.camera)}else _=null;if(I.pop(),I.length>0)V=I[I.length-1];else V=null;if(j!==null)j.renderEnd()};function d9(k,S,l,f){if(k.visible===!1)return;if(k.layers.test(S.layers)){if(k.isGroup)l=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(S)}else if(k.isLight){if(_.pushLight(k),k.castShadow)_.pushShadow(k)}else if(k.isSprite){let R0=S.isArrayCamera?A6:a0;if(!k.frustumCulled||k.intersectsFrustum(R0)){if(f)n6.setFromMatrixPosition(k.matrixWorld).applyMatrix4(k5);let Y0=h.update(k),O0=k.material;if(O0.visible)V.push(k,Y0,O0,l,n6.z,null,S)}}else if(k.isMesh||k.isLine||k.isPoints){let R0=S.isArrayCamera?A6:a0;if(!k.frustumCulled||k.intersectsFrustum(R0)){let Y0=h.update(k),O0=k.material;if(f){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();n6.copy(k.boundingSphere.center)}else{if(Y0.boundingSphere===null)Y0.computeBoundingSphere();n6.copy(Y0.boundingSphere.center)}n6.applyMatrix4(k.matrixWorld).applyMatrix4(k5)}if(Array.isArray(O0)){let _0=Y0.groups;for(let x0=0,i0=_0.length;x0<i0;x0++){let L0=_0[x0],o0=O0[L0.materialIndex];if(o0&&o0.visible)V.push(k,Y0,o0,l,n6.z,L0,S)}}else if(O0.visible)V.push(k,Y0,O0,l,n6.z,null,S)}}}let U0=k.children;for(let R0=0,Y0=U0.length;R0<Y0;R0++)d9(U0[R0],S,l,f)}function PJ(k,S,l,f){let{opaque:x,transmissive:U0,transparent:R0}=k;if(_.setupLightsView(l),w6===!0)m.setGlobalState(T.clippingPlanes,l);if(f)G0.viewport(t.copy(f));if(x.length>0)q1(x,S,l);if(U0.length>0)q1(U0,S,l);if(R0.length>0)q1(R0,S,l);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function IJ(k,S,l,f){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[f.id]===void 0){let L0=U6.has("EXT_color_buffer_half_float")||U6.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[f.id]=new O5(1,1,{generateMipmaps:!0,type:L0?b5:P5,minFilter:o5,samples:Math.max(4,f6.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:d0.workingColorSpace})}let U0=_.state.transmissionRenderTarget[f.id],R0=f.viewport||t;U0.setSize(R0.z*T.transmissionResolutionScale,R0.w*T.transmissionResolutionScale);let Y0=T.getRenderTarget(),O0=T.getActiveCubeFace(),_0=T.getActiveMipmapLevel();if(T.setRenderTarget(U0),T.getClearColor(i),Q0=T.getClearAlpha(),Q0<1)T.setClearColor(16777215,0.5);if(T.clear(),q5)H0.render(l);let x0=T.toneMapping;T.toneMapping=$2;let i0=f.viewport;if(f.viewport!==void 0)f.viewport=void 0;if(_.setupLightsView(f),w6===!0)m.setGlobalState(T.clippingPlanes,f);if(q1(k,l,f),f0.updateMultisampleRenderTarget(U0),f0.updateRenderTargetMipmap(U0),U6.has("WEBGL_multisampled_render_to_texture")===!1){let L0=!1;for(let o0=0,S6=S.length;o0<S6;o0++){let D6=S[o0],{object:O6,geometry:i6,material:M0,group:$5}=D6;if(M0.side===e6&&O6.layers.test(f.layers)){let W6=M0.side;M0.side=t6,M0.needsUpdate=!0,AJ(O6,l,f,i6,M0,$5),M0.side=W6,M0.needsUpdate=!0,L0=!0}}if(L0===!0)f0.updateMultisampleRenderTarget(U0),f0.updateRenderTargetMipmap(U0)}if(T.setRenderTarget(Y0,O0,_0),T.setClearColor(i,Q0),i0!==void 0)f.viewport=i0;T.toneMapping=x0}function q1(k,S,l){let f=S.isScene===!0?S.overrideMaterial:null;for(let x=0,U0=k.length;x<U0;x++){let R0=k[x],{object:Y0,geometry:O0,group:_0}=R0,x0=R0.material;if(x0.allowOverride===!0&&f!==null)x0=f;if(Y0.layers.test(l.layers))AJ(Y0,S,l,O0,x0,_0)}}function AJ(k,S,l,f,x,U0){if(j!==null&&x.isNodeMaterial)j.setObject(k,x);if(k.onBeforeRender(T,S,l,f,x,U0),k.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),x.onBeforeRender(T,S,l,f,k,U0),x.transparent===!0&&x.side===e6&&x.forceSinglePass===!1)x.side=t6,x.needsUpdate=!0,T.renderBufferDirect(l,S,f,x,k,U0),x.side=c2,x.needsUpdate=!0,T.renderBufferDirect(l,S,f,x,k,U0),x.side=e6;else T.renderBufferDirect(l,S,f,x,k,U0);k.onAfterRender(T,S,l,f,x,U0)}function wJ(k){let S=0;for(let l of k)if(l.texture!==null)S++;return S}function z8(k,S,l){if(S.isScene!==!0)S=F5;let f=j0.get(k),x=_.state.lights,U0=_.state.shadowsArray,R0=x.state.version,Y0=e.getParameters(k,x.state,U0,S,l,_.state.lightProbeGridArray),O0=e.getProgramCacheKey(Y0),_0=f.programs;f.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?S.environment:null,f.fog=S.fog;let x0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(f.envMap=s6.get(k.envMap||f.environment,x0),f.envMapRotation=f.environment!==null&&k.envMap===null?S.environmentRotation:k.envMapRotation,_0===void 0)k.addEventListener("dispose",q0),_0=new Map,f.programs=_0,f.programVariants=new Map;let i0=_0.get(O0);if(i0!==void 0){if(f.currentProgram===i0&&f.lightsStateVersion===R0)return SJ(k,Y0),i0}else{if(Y0.uniforms=e.getUniforms(k),j!==null&&k.isNodeMaterial)j.build(k,l,Y0);k.onBeforeCompile(Y0,T),i0=e.acquireProgram(Y0,O0),_0.set(O0,i0),f.uniforms=Y0.uniforms}let L0=f.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)L0.clippingPlanes=m.uniform;if(SJ(k,Y0),f.needsLights=vZ(k),f.lightsStateVersion=R0,f.needsLights)L0.ambientLightColor.value=x.state.ambient,L0.lightProbe.value=x.state.probe,L0.sunLights.value=x.state.sun,L0.sunLightShadows.value=x.state.sunShadow,L0.directionalLights.value=x.state.directional,L0.directionalLightShadows.value=x.state.directionalShadow,L0.spotLights.value=x.state.spot,L0.spotLightShadows.value=x.state.spotShadow,L0.rectAreaLights.value=x.state.rectArea,L0.ltc_1.value=x.state.rectAreaLTC1,L0.ltc_2.value=x.state.rectAreaLTC2,L0.pointLights.value=x.state.point,L0.pointLightShadows.value=x.state.pointShadow,L0.hemisphereLights.value=x.state.hemi,L0.sunShadowMatrix.value=x.state.sunShadowMatrix,L0.sunShadowCascade.value=x.state.sunShadowCascade,L0.directionalShadowMatrix.value=x.state.directionalShadowMatrix,L0.spotLightMatrix.value=x.state.spotLightMatrix,L0.spotLightMap.value=x.state.spotLightMap,L0.pointShadowMatrix.value=x.state.pointShadowMatrix;return f.numLightProbeGrids=wJ(_.state.lightProbeGridArray),f.currentProgram=i0,f.uniformsList=null,i0}function TZ(k,S,l,f,x){let U0=j0.get(k),R0=U0.currentProgram.id+","+f+","+x,Y0=U0.programVariants.get(R0);if(Y0===void 0)Y0=z8(k,S,l),U0.programVariants.set(R0,Y0);else U0.currentProgram=Y0,U0.uniformsList=null,U0.outputColorSpace=f,U0.toneMapping=x;return Y0}function TJ(k){if(k.uniformsList===null){let S=k.currentProgram.getUniforms();k.uniformsList=Z1.seqWithValue(S.seq,k.uniforms)}return k.uniformsList}function SJ(k,S){let l=j0.get(k);l.outputColorSpace=S.outputColorSpace,l.batching=S.batching,l.batchingColor=S.batchingColor,l.instancing=S.instancing,l.instancingColor=S.instancingColor,l.instancingMorph=S.instancingMorph,l.skinning=S.skinning,l.morphTargets=S.morphTargets,l.morphNormals=S.morphNormals,l.morphColors=S.morphColors,l.morphTargetsCount=S.morphTargetsCount,l.numClippingPlanes=S.numClippingPlanes,l.numIntersection=S.numClipIntersection,l.vertexAlphas=S.vertexAlphas,l.vertexTangents=S.vertexTangents,l.toneMapping=S.toneMapping}function SZ(k,S,l,f,x){if(S.isScene!==!0)S=F5;f0.resetTextureUnits();let U0=S.fog,R0=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,Y0=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:d0.workingColorSpace,O0=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,_0=s6.get(f.envMap||R0,O0),x0=f.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,i0=!!l.attributes.tangent&&(!!f.normalMap||f.anisotropy>0),L0=!!l.morphAttributes.position,o0=!!l.morphAttributes.normal,S6=!!l.morphAttributes.color,D6=$2;if(f.toneMapped){if(b===null||b.isXRRenderTarget===!0)D6=T.toneMapping}let O6=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i6=O6!==void 0?O6.length:0,M0=j0.get(f),$5=_.state.lights;if(w6===!0){if(N5===!0||k!==u){let _6=k===u&&f.id===K0;m.setState(f,k,_6)}}let W6=!1,K7=!1;if(f.version===M0.__version){if(M0.needsLights&&M0.lightsStateVersion!==$5.state.version)W6=!0;else if(x.isBatchedMesh&&M0.batching===!1)W6=!0;else if(!x.isBatchedMesh&&M0.batching===!0)W6=!0;else if(x.isBatchedMesh&&M0.batchingColor===!0&&x._colorsTexture===null)W6=!0;else if(x.isBatchedMesh&&M0.batchingColor===!1&&x._colorsTexture!==null)W6=!0;else if(x.isInstancedMesh&&M0.instancing===!1)W6=!0;else if(!x.isInstancedMesh&&M0.instancing===!0)W6=!0;else if(x.isSkinnedMesh&&M0.skinning===!1)W6=!0;else if(!x.isSkinnedMesh&&M0.skinning===!0)W6=!0;else if(x.isInstancedMesh&&M0.instancingColor===!0&&x.instanceColor===null)W6=!0;else if(x.isInstancedMesh&&M0.instancingColor===!1&&x.instanceColor!==null)W6=!0;else if(x.isInstancedMesh&&M0.instancingMorph===!0&&x.morphTexture===null)W6=!0;else if(x.isInstancedMesh&&M0.instancingMorph===!1&&x.morphTexture!==null)W6=!0;else if(M0.envMap!==_0)W6=!0;else if(f.fog===!0&&M0.fog!==U0)W6=!0;else if(M0.numClippingPlanes!==void 0&&(M0.numClippingPlanes!==m.numPlanes||M0.numIntersection!==m.numIntersection))W6=!0;else if(M0.vertexAlphas!==x0)W6=!0;else if(M0.vertexTangents!==i0)W6=!0;else if(M0.morphTargets!==L0)W6=!0;else if(M0.morphNormals!==o0)W6=!0;else if(M0.morphColors!==S6)W6=!0;else if(M0.morphTargetsCount!==i6)W6=!0;else if(M0.numLightProbeGrids!==wJ(_.state.lightProbeGridArray))W6=!0;else if(M0.outputColorSpace!==Y0||M0.toneMapping!==D6)K7=!0}else W6=!0,M0.__version=f.version;let o6=M0.currentProgram;if(W6===!0||K7===!0){if(o6=K7===!0?TZ(f,S,x,Y0,D6):z8(f,S,x),j&&f.isNodeMaterial)j.onUpdateProgram(f,o6,M0)}let O1=!1,f2=!1,H7=!1,r0=o6.getUniforms(),d6=M0.uniforms;if(G0.useProgram(o6.program))O1=!0,f2=!0,H7=!0;if(f.id!==K0)K0=f.id,f2=!0;if(O1||u!==k){if(G0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();r0.setValue(y,"projectionMatrix",k.projectionMatrix),r0.setValue(y,"viewMatrix",k.matrixWorldInverse);let b6=r0.map.cameraPosition;if(b6!==void 0)b6.setValue(y,T6.setFromMatrixPosition(k.matrixWorld));if(f6.logarithmicDepthBuffer)r0.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(f.isMeshPhongMaterial||f.isMeshToonMaterial||f.isMeshLambertMaterial||f.isMeshBasicMaterial||f.isMeshStandardMaterial||f.isShaderMaterial)r0.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(u!==k)u=k,f2=!0,H7=!0}if(M0.needsLights){if($5.state.sunShadowMap.length>0)r0.setValue(y,"sunShadowMap",$5.state.sunShadowMap,f0);if($5.state.directionalShadowMap.length>0)r0.setValue(y,"directionalShadowMap",$5.state.directionalShadowMap,f0);if($5.state.spotShadowMap.length>0)r0.setValue(y,"spotShadowMap",$5.state.spotShadowMap,f0);if($5.state.pointShadowMap.length>0)r0.setValue(y,"pointShadowMap",$5.state.pointShadowMap,f0)}if(x.isSkinnedMesh){r0.setOptional(y,x,"bindMatrix"),r0.setOptional(y,x,"bindMatrixInverse");let _6=x.skeleton;if(_6){if(_6.boneTexture===null)_6.computeBoneTexture();r0.setValue(y,"boneTexture",_6.boneTexture,f0)}}if(x.isBatchedMesh){if(r0.setOptional(y,x,"batchingTexture"),r0.setValue(y,"batchingTexture",x._matricesTexture,f0),r0.setOptional(y,x,"batchingIdTexture"),r0.setValue(y,"batchingIdTexture",x._indirectTexture,f0),r0.setOptional(y,x,"batchingColorTexture"),x._colorsTexture!==null)r0.setValue(y,"batchingColorTexture",x._colorsTexture,f0)}let u5=l.morphAttributes;if(u5.position!==void 0||u5.normal!==void 0||u5.color!==void 0)w.update(x,l,o6);if(f2||M0.receiveShadow!==x.receiveShadow)M0.receiveShadow=x.receiveShadow,r0.setValue(y,"receiveShadow",x.receiveShadow);if((f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial)&&f.envMap===null&&S.environment!==null)d6.envMapIntensity.value=S.environmentIntensity;if(d6.dfgLUT!==void 0)d6.dfgLUT.value=kE();if(f2){if(r0.setValue(y,"toneMappingExposure",T.toneMappingExposure),M0.needsLights)jZ(d6,H7);if(U0&&f.fog===!0)r.refreshFogUniforms(d6,U0);if(r.refreshMaterialUniforms(d6,f,S0,w0,_.state.transmissionRenderTarget[k.id]),M0.needsLights&&M0.numLightProbeGrids>0){let _6=C,b6=0;for(let D2 of _.state.lightProbeGridArray){if(D2.texture===null)continue;_6.textures[b6]=D2.texture,_6.min[b6]=D2.boundingBox.min,_6.max[b6]=D2.boundingBox.max,_6.resolution[b6]=D2.resolution,b6++}for(let D2 in _6)_6[D2].length=b6;d6.probesSH.value=_6.textures,d6.probesMin.value=_6.min,d6.probesMax.value=_6.max,d6.probesResolution.value=_6.resolution}Z1.upload(y,TJ(M0),d6,f0)}if(f.isShaderMaterial&&f.uniformsNeedUpdate===!0)Z1.upload(y,TJ(M0),d6,f0),f.uniformsNeedUpdate=!1;if(f.isSpriteMaterial)r0.setValue(y,"center",x.center);if(r0.setValue(y,"modelViewMatrix",x.modelViewMatrix),r0.setValue(y,"normalMatrix",x.normalMatrix),r0.setValue(y,"modelMatrix",x.matrixWorld),f.uniformsGroups!==void 0){let _6=f.uniformsGroups;for(let b6=0,D2=_6.length;b6<D2;b6++){let vJ=_6[b6];E0.update(vJ,o6),E0.bind(vJ,o6)}}return o6}function jZ(k,S){k.ambientLightColor.needsUpdate=S,k.lightProbe.needsUpdate=S,k.sunLights.needsUpdate=S,k.sunLightShadows.needsUpdate=S,k.directionalLights.needsUpdate=S,k.directionalLightShadows.needsUpdate=S,k.pointLights.needsUpdate=S,k.pointLightShadows.needsUpdate=S,k.spotLights.needsUpdate=S,k.spotLightShadows.needsUpdate=S,k.rectAreaLights.needsUpdate=S,k.hemisphereLights.needsUpdate=S}function vZ(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(k,S,l){let f=j0.get(k);if(f.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,f.__autoAllocateDepthBuffer===!1)f.__useRenderToTexture=!1;j0.get(k.texture).__webglTexture=S,j0.get(k.depthTexture).__webglTexture=f.__autoAllocateDepthBuffer?void 0:l,f.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,S){let l=j0.get(k);l.__webglFramebuffer=S,l.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(k,S=0,l=0){b=k,c=S,a=l;let f=null,x=!1,U0=!1;if(k){let Y0=j0.get(k);if(Y0.__useDefaultFramebuffer!==void 0){G0.bindFramebuffer(y.FRAMEBUFFER,Y0.__webglFramebuffer),t.copy(k.viewport),W0.copy(k.scissor),k0=k.scissorTest,G0.viewport(t),G0.scissor(W0),G0.setScissorTest(k0),K0=-1;return}else if(Y0.__webglFramebuffer===void 0)f0.setupRenderTarget(k);else if(Y0.__hasExternalTextures)f0.rebindTextures(k,j0.get(k.texture).__webglTexture,j0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let x0=k.depthTexture;if(Y0.__boundDepthTexture!==x0){if(x0!==null&&j0.has(x0)&&(k.width!==x0.image.width||k.height!==x0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");f0.setupDepthRenderbuffer(k)}}let O0=k.texture;if(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)U0=!0;let _0=j0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(_0[S]))f=_0[S][l];else f=_0[S];x=!0}else if(k.samples>0&&f0.useMultisampledRTT(k)===!1)f=j0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(_0))f=_0[l];else f=_0;t.copy(k.viewport),W0.copy(k.scissor),k0=k.scissorTest}else t.copy(c0).multiplyScalar(S0).floor(),W0.copy(b0).multiplyScalar(S0).floor(),k0=k6;if(l!==0)f=g;if(G0.bindFramebuffer(y.FRAMEBUFFER,f))G0.drawBuffers(k,f);if(G0.viewport(t),G0.scissor(W0),G0.setScissorTest(k0),x){let Y0=j0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+S,Y0.__webglTexture,l)}else if(U0){let Y0=S;for(let O0=0;O0<k.textures.length;O0++){let _0=j0.get(k.textures[O0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+O0,_0.__webglTexture,l,Y0)}}else if(k!==null&&l!==0){let Y0=j0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Y0.__webglTexture,l)}K0=-1};function jJ(k){let S=j0.get(k);if(S.__readFormat!==k.format||S.__readType!==k.type)S.__readFormat=k.format,S.__readType=k.type,S.__formatReadable=f6.textureFormatReadable(k.format),S.__typeReadable=f6.textureTypeReadable(k.type);return S}if(this.readRenderTargetPixels=function(k,S,l,f,x,U0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget)){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O0=j0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0){G0.bindFramebuffer(y.FRAMEBUFFER,O0);try{let _0=k.textures[Y0],x0=_0.format,i0=_0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+Y0);let L0=jJ(_0);if(L0.__formatReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(L0.__typeReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=k.width-f&&(l>=0&&l<=k.height-x))y.readPixels(S,l,f,x,J0.convert(x0),J0.convert(i0),U0)}finally{let _0=b!==null?j0.get(b).__webglFramebuffer:null;G0.bindFramebuffer(y.FRAMEBUFFER,_0)}}},this.readRenderTargetPixelsAsync=async function(k,S,l,f,x,U0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O0=j0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0)if(S>=0&&S<=k.width-f&&(l>=0&&l<=k.height-x)){G0.bindFramebuffer(y.FRAMEBUFFER,O0);let _0=k.textures[Y0],x0=_0.format,i0=_0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+Y0);let L0=jJ(_0);if(L0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(L0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let o0=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,o0),y.bufferData(y.PIXEL_PACK_BUFFER,U0.byteLength,y.STREAM_READ),y.readPixels(S,l,f,x,J0.convert(x0),J0.convert(i0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let S6=b!==null?j0.get(b).__webglFramebuffer:null;G0.bindFramebuffer(y.FRAMEBUFFER,S6);let D6=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await LW(y,D6,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,o0),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,U0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(o0),y.deleteSync(D6),U0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,S=null,l=0){let f=Math.pow(2,-l),x=Math.floor(k.image.width*f),U0=Math.floor(k.image.height*f),R0=S!==null?S.x:0,Y0=S!==null?S.y:0;f0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,R0,Y0,x,U0),G0.unbindTexture()},this.copyTextureToTexture=function(k,S,l=null,f=null,x=0,U0=0){let R0,Y0,O0,_0,x0,i0,L0,o0,S6,D6=k.isCompressedTexture?k.mipmaps[U0]:k.image;if(l!==null)R0=l.max.x-l.min.x,Y0=l.max.y-l.min.y,O0=l.isBox3?l.max.z-l.min.z:1,_0=l.min.x,x0=l.min.y,i0=l.isBox3?l.min.z:0;else{let r0=Math.pow(2,-x);if(R0=Math.floor(D6.width*r0),Y0=Math.floor(D6.height*r0),k.isDataArrayTexture)O0=D6.depth;else if(k.isData3DTexture)O0=Math.floor(D6.depth*r0);else O0=1;_0=0,x0=0,i0=0}if(f!==null)L0=f.x,o0=f.y,S6=f.z;else L0=0,o0=0,S6=0;let O6=J0.convert(S.format),i6=J0.convert(S.type),M0;if(S.isData3DTexture)f0.setTexture3D(S,0),M0=y.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)f0.setTexture2DArray(S,0),M0=y.TEXTURE_2D_ARRAY;else f0.setTexture2D(S,0),M0=y.TEXTURE_2D;G0.activeTexture(y.TEXTURE0),G0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,S.flipY),G0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),G0.pixelStorei(y.UNPACK_ALIGNMENT,S.unpackAlignment);let $5=G0.getParameter(y.UNPACK_ROW_LENGTH),W6=G0.getParameter(y.UNPACK_IMAGE_HEIGHT),K7=G0.getParameter(y.UNPACK_SKIP_PIXELS),o6=G0.getParameter(y.UNPACK_SKIP_ROWS),O1=G0.getParameter(y.UNPACK_SKIP_IMAGES);G0.pixelStorei(y.UNPACK_ROW_LENGTH,D6.width),G0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,D6.height),G0.pixelStorei(y.UNPACK_SKIP_PIXELS,_0),G0.pixelStorei(y.UNPACK_SKIP_ROWS,x0),G0.pixelStorei(y.UNPACK_SKIP_IMAGES,i0);let f2=k.isDataArrayTexture||k.isData3DTexture,H7=S.isDataArrayTexture||S.isData3DTexture;if(k.isDepthTexture){let r0=j0.get(k),d6=j0.get(S),u5=j0.get(r0.__renderTarget),_6=j0.get(d6.__renderTarget);G0.bindFramebuffer(y.READ_FRAMEBUFFER,u5.__webglFramebuffer),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,_6.__webglFramebuffer);for(let b6=0;b6<O0;b6++){if(f2)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,j0.get(k).__webglTexture,x,i0+b6),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,j0.get(S).__webglTexture,U0,S6+b6);y.blitFramebuffer(_0,x0,_0+R0,x0+Y0,L0,o0,L0+R0,o0+Y0,y.DEPTH_BUFFER_BIT,y.NEAREST)}G0.bindFramebuffer(y.READ_FRAMEBUFFER,null),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(x!==0||k.isRenderTargetTexture||j0.has(k)){let r0=j0.get(k),d6=j0.get(S);G0.bindFramebuffer(y.READ_FRAMEBUFFER,o),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,A);for(let u5=0;u5<O0;u5++){if(f2)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,r0.__webglTexture,x,i0+u5);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,r0.__webglTexture,x);if(H7)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,d6.__webglTexture,U0,S6+u5);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,d6.__webglTexture,U0);if(x!==0)y.blitFramebuffer(_0,x0,_0+R0,x0+Y0,L0,o0,L0+R0,o0+Y0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(H7)y.copyTexSubImage3D(M0,U0,L0,o0,S6+u5,_0,x0,R0,Y0);else y.copyTexSubImage2D(M0,U0,L0,o0,_0,x0,R0,Y0)}G0.bindFramebuffer(y.READ_FRAMEBUFFER,null),G0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(H7)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(M0,U0,L0,o0,S6,R0,Y0,O0,O6,i6,D6.data);else if(S.isCompressedArrayTexture)y.compressedTexSubImage3D(M0,U0,L0,o0,S6,R0,Y0,O0,O6,D6.data);else y.texSubImage3D(M0,U0,L0,o0,S6,R0,Y0,O0,O6,i6,D6);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,U0,L0,o0,R0,Y0,O6,i6,D6.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,U0,L0,o0,D6.width,D6.height,O6,D6.data);else y.texSubImage2D(y.TEXTURE_2D,U0,L0,o0,R0,Y0,O6,i6,D6);if(G0.pixelStorei(y.UNPACK_ROW_LENGTH,$5),G0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,W6),G0.pixelStorei(y.UNPACK_SKIP_PIXELS,K7),G0.pixelStorei(y.UNPACK_SKIP_ROWS,o6),G0.pixelStorei(y.UNPACK_SKIP_IMAGES,O1),U0===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0)y.generateMipmap(M0);G0.unbindTexture()},this.initRenderTarget=function(k){if(j0.get(k).__webglFramebuffer===void 0)f0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)f0.setTextureCube(k,0);else if(k.isData3DTexture)f0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)f0.setTexture2DArray(k,0);else f0.setTexture2D(k,0);G0.unbindTexture()},this.resetState=function(){c=0,a=0,b=null,G0.reset(),$0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return V4}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=d0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=d0._getUnpackColorSpace()}}var{sin:Y6,cos:a5,PI:X6,abs:r5,hypot:q8,min:H1,max:g5,atan2:O8}=Math,{clamp:M6,lerp:H5}=Y2,F6=(...J)=>new v(...J);function N6(J,Q,W){let $=M6((W-J)/(Q-J),0,1);return $*$*(3-2*$)}var Y1=(J,Q,W)=>J+O8(Y6(Q-J),a5(Q-J))*W,c6=(J,Q,W,$=5)=>H5(J,Q,1-Math.exp(-W*$)),Z6=[[-4,9,0],[22,34,1.3],[50,76,1.8],[91,102,4.2],[121,136,3.8],[152,166,6.6],[186,199,8.35]].map(([J,Q,W],$)=>({a:J,b:Q,y:W,i:$})),m6=Z6.length-1,N2=198.73,F2=[5.7,62,129,160],X1=[56,69.8],O$=["Under the Dampers","Copper Winding","The Hammers","Up High","Under the Lid","The Last Octave","The Rim"],U1=(J)=>M6(Math.round(J/3.3),-1,1)*3.3;function R8(J,Q){let W=Z6[J],$=Z6[J+1];return H5(W.y,$.y,M6((Q-W.b)/($.a-W.b),0,1))}function w9(J,Q){return-0.24*N6(0,0.18,J)+0.24*N6(0.28,0.02,Q)}function R$(J,Q){let W=J-Math.abs(Q)/41;return W<0?0:Math.sin(22*W)*Math.exp(-5.4*W)*0.46}var i4=3.06,o4=5.55,s4=0.32,L$=0.48;class L8{at=-1/0;lift=0;remaining=0;constructor(J,Q,W,$,Z){Object.assign(this,{d:J,half:Q,duration:W,phase:$,hammer:Z}),this.line=Q+0.31,this.clearance=Z?0.49:0.215;let K=0.5-Math.sin(Math.asin(2*this.clearance-1)/3);this.closeAt=W+L$*K}cue(J,Q){if(J.accent&&(J.q-this.phase)%(this.hammer?8:6)===0&&Q-this.at>this.closeAt+s4)this.at=Q}update(J){let Q=J-this.at,W=Q<=0?1:1-0.13*(1-Math.exp(-Q*3.2))*N6(this.duration,0,Q);this.lift=N6(-s4,0,Q)*W*N6(this.duration+L$,this.duration,Q),this.open=this.lift>=this.clearance,this.remaining=this.open?Math.max(0,this.closeAt-Q):0}canStart(J,Q=i4){return this.remaining>(J+this.half)/Q+0.13}approach(J,Q,W=1.65){let $=(this.d-J.d)*Q;return!J.inside&&$>=this.half-0.000001&&$<=this.line+W}}function T9(){return[new L8(X1[0],2.29,1.98,0,!0),new L8(F2[1],1.05,1.04,2,!1),new L8(X1[1],2.29,1.76,4,!0),new L8(F2[2],1.05,0.94,0,!1),new L8(F2[3],1.05,0.87,4,!1)]}function M$(J,Q){J.music.upcoming(Q+s4,(W,$)=>{for(let Z of J.passages)Z.cue(W,$)});for(let W of J.passages)W.update(Q)}function S9(J,Q,W,$){return J.passages.find((Z)=>Z.approach(Q,W,$))}function V$(J,Q,W){let $=Q===J.player;if(Q.inside){let{gate:Z,dir:K}=Q.inside;if(Math.abs(Q.d-Z.d)>=Z.half){if((Q.d-Z.d)*K>0)Q.passed++;Q.inside=null,Q.dash=null}else if(!Z.open){if(Q.inside=null,Q.dash=null,Q.blows++,Q.state="recoil",Q.start=J.time,Q.kick={time:J.time,from:Q.d,to:Z.d-K*(Z.line+1.06),dir:K,gate:Z},Q.vd=Q.vx=Q.stride=0,$)Q.blocked=K,J.shakes=1,J.events.push({fx:"bump"});return!0}return!1}for(let Z of J.passages){if(Math.abs(Q.d-Z.d)>=Z.half)continue;let K=W<Z.d?1:-1;if(!Z.open||$&&Q.blocked===K){if(Q.d=Z.d-K*Z.half,Q.vd=0,Q.dash=null,$)Q.blocked=K}else Q.inside={gate:Z,dir:K};break}return!1}function D$(J,Q){let W=M6((J.time-Q.start)/0.48,0,1),{from:$,to:Z}=Q.kick;if(Q.d=H5($,Z,1-(1-W)**3),W>=1){if(Q.state="walk",Q.land=J.time,Q===J.player)J.events.push({fx:"land"})}}var B$=[[0,54,69,3.5],[0,66,69,3.5],[4,23,62,0.5],[4,35,62,0.25],[4.5,37,62,0.25],[5,30,62,0.5],[5,38,62,0.25],[5.5,40,62,0.25],[6,23,62,0.5],[6,42,62,0.25],[6.5,38,62,0.25],[7,30,62,0.5],[7,42,62,0.5],[8,23,62,0.5],[8,41,62,0.25],[8.5,37,62,0.25],[9,30,62,0.5],[9,41,62,0.5],[10,23,62,0.5],[10,40,62,0.25],[10.5,36,62,0.25],[11,30,62,0.5],[11,40,62,0.5],[12,23,62,0.5],[12,35,62,0.25],[12.5,37,62,0.25],[13,30,62,0.5],[13,38,62,0.25],[13.5,40,62,0.25],[14,23,62,0.5],[14,42,62,0.25],[14.5,38,62,0.25],[15,30,62,0.5],[15,42,62,0.25],[15.5,47,62,0.25],[16,26,62,0.5],[16,45,62,0.25],[16.5,42,62,0.25],[17,33,62,0.5],[17,38,62,0.25],[17.5,42,62,0.25],[18,26,62,0.5],[18,45,62,1.75],[19,33,62,0.5],[20,23,62,0.5],[20,47,62,0.25],[20.5,49,62,0.25],[21,30,62,0.5],[21,50,62,0.25],[21.5,52,62,0.25],[22,23,62,0.5],[22,54,62,0.25],[22.5,50,62,0.25],[23,30,62,0.5],[23,54,62,0.5],[24,23,62,0.5],[24,53,62,0.25],[24.5,49,62,0.25],[25,30,62,0.5],[25,53,62,0.5],[26,23,62,0.5],[26,52,62,0.25],[26.5,48,62,0.25],[27,30,62,0.5],[27,52,62,0.5],[28,23,62,0.5],[28,47,62,0.25],[28.5,49,62,0.25],[29,30,62,0.5],[29,50,62,0.25],[29.5,52,62,0.25],[30,23,62,0.5],[30,54,62,0.25],[30.5,50,62,0.25],[31,30,62,0.5],[31,54,62,0.25],[31.5,59,62,0.25],[32,26,62,0.5],[32,57,62,0.25],[32.5,54,62,0.25],[33,33,62,0.5],[33,50,62,0.25],[33.5,54,62,0.25],[34,26,62,0.5],[34,45,62,1.75],[34,57,62,1.75],[35,33,62,0.5],[36,30,62,0.875],[36,42,62,0.25],[36.5,44,62,0.25],[37,37,62,0.875],[37,46,62,0.25],[37.5,47,62,0.25],[38,30,62,0.875],[38,49,62,0.25],[38.5,46,62,0.25],[39,37,62,0.875],[39,49,62,0.5],[40,26,62,0.875],[40,50,62,0.25],[40.5,46,62,0.25],[41,34,62,0.875],[41,50,62,0.5],[42,30,62,0.875],[42,49,62,0.25],[42.5,46,62,0.25],[43,37,62,0.875],[43,49,62,0.5],[44,30,62,0.875],[44,42,62,0.25],[44.5,44,62,0.25],[45,37,62,0.875],[45,46,62,0.25],[45.5,47,62,0.25],[46,30,62,0.875],[46,49,62,0.25],[46.5,46,62,0.25],[47,37,62,0.875],[47,49,62,0.5],[48,26,62,0.875],[48,50,62,0.25],[48.5,46,62,0.25],[49,34,62,0.875],[49,50,62,0.5],[50,30,62,0.875],[50,49,62,1.75],[51,37,62,0.875],[52,30,62,0.875],[52,54,62,0.25],[52.5,56,62,0.25],[53,37,62,0.875],[53,58,62,0.25],[53.5,59,62,0.25],[54,30,62,0.875],[54,61,62,0.25],[54.5,58,62,0.25],[55,37,62,0.875],[55,61,62,0.5],[56,26,62,0.875],[56,62,62,0.25],[56.5,58,62,0.25],[57,34,62,0.875],[57,62,62,0.5],[58,30,62,0.875],[58,61,62,0.25],[58.5,58,62,0.25],[59,37,62,0.875],[59,61,62,0.5],[60,30,62,0.875],[60,54,62,0.25],[60.5,56,62,0.25],[61,37,62,0.875],[61,58,62,0.25],[61.5,59,62,0.25],[62,30,62,0.875],[62,61,62,0.25],[62.5,58,62,0.25],[63,37,62,0.875],[63,61,62,0.5],[64,26,62,0.875],[64,62,62,0.25],[64.5,58,62,0.25],[65,34,62,0.875],[65,62,62,0.5],[66,30,62,0.875],[66,49,62,1.75],[66,61,62,1.75],[67,37,62,0.875],[68,23,62,0.5],[68,35,62,0.25],[68.5,37,62,0.25],[69,30,62,0.5],[69,38,62,0.25],[69.5,40,62,0.25],[70,23,62,0.5],[70,42,62,0.25],[70.5,38,62,0.25],[71,30,62,0.5],[71,42,62,0.5],[72,23,62,0.5],[72,41,62,0.25],[72.5,37,62,0.25],[73,30,62,0.5],[73,41,62,0.5],[74,23,62,0.5],[74,40,62,0.25],[74.5,36,62,0.25],[75,30,62,0.5],[75,40,62,0.5],[76,23,62,0.5],[76,35,62,0.25],[76.5,37,62,0.25],[77,30,62,0.5],[77,38,62,0.25],[77.5,40,62,0.25],[78,23,62,0.5],[78,42,62,0.25],[78.5,38,62,0.25],[79,30,62,0.5],[79,42,62,0.25],[79.5,47,62,0.25],[80,26,62,0.5],[80,45,62,0.25],[80.5,42,62,0.25],[81,33,62,0.5],[81,38,62,0.25],[81.5,42,62,0.25],[82,26,62,0.5],[82,45,62,1.75],[83,33,62,0.5],[84,23,62,0.5],[84,47,62,0.25],[84.5,49,62,0.25],[85,30,62,0.5],[85,50,62,0.25],[85.5,52,62,0.25],[86,23,62,0.5],[86,54,62,0.25],[86.5,50,62,0.25],[87,30,62,0.5],[87,54,62,0.5],[88,23,62,0.5],[88,53,62,0.25],[88.5,49,62,0.25],[89,30,62,0.5],[89,53,62,0.5],[90,23,62,0.5],[90,52,62,0.25],[90.5,48,62,0.25],[91,30,62,0.5],[91,52,62,0.5],[92,23,62,0.5],[92,47,62,0.25],[92.5,49,62,0.25],[93,35,62,0.5],[93,50,62,0.25],[93.5,52,62,0.25],[94,33,62,0.5],[94,54,62,0.25],[94.5,50,62,0.25],[95,31,62,0.5],[95,54,62,0.25],[95.5,59,62,0.25],[96,30,62,0.5],[96,57,62,0.25],[96.5,54,62,0.25],[97,28,62,0.5],[97,50,62,0.25],[97.5,54,62,0.25],[98,25,62,0.5],[98,45,62,1.75],[98,57,62,1.75],[99,23,62,0.5],[100,23,62,0.875],[100,59,62,0.25],[100.5,61,62,0.25],[101,42,62,0.25],[101,50,62,0.25],[101,54,62,0.25],[101,62,62,0.25],[101.25,41,62,0.25],[101.5,42,62,0.4375],[101.5,64,62,0.25],[102,35,62,0.5],[102,66,62,0.25],[102.5,62,62,0.25],[103,42,62,0.25],[103,50,62,0.25],[103,54,62,0.5],[103,66,62,0.5],[103.25,41,62,0.25],[103.5,42,62,0.4375],[104,35,62,0.5],[104,65,62,0.25],[104.5,61,62,0.25],[105,42,62,0.25],[105,49,62,0.25],[105,53,62,0.5],[105,65,62,0.5],[105.25,41,62,0.25],[105.5,42,62,0.4375],[106,35,62,0.5],[106,64,62,0.25],[106.5,60,62,0.25],[107,42,62,0.25],[107,48,62,0.25],[107,52,62,0.5],[107,64,62,0.5],[107.25,41,62,0.25],[107.5,42,62,0.4375],[108,35,62,0.5],[108,59,62,0.25],[108.5,61,62,0.25],[109,42,62,0.25],[109,50,62,0.25],[109,54,62,0.25],[109,62,62,0.25],[109.25,41,62,0.25],[109.5,42,62,0.4375],[109.5,64,62,0.25],[110,35,62,0.5],[110,66,62,0.25],[110.5,62,62,0.25],[111,42,62,0.25],[111,50,62,0.25],[111,66,62,0.25],[111.25,41,62,0.25],[111.5,42,62,0.4375],[111.5,71,62,0.25],[112,38,62,0.5],[112,69,62,0.25],[112.5,66,62,0.25],[113,45,62,0.25],[113,54,62,0.25],[113,57,62,0.25],[113,62,62,0.25],[113.25,44,62,0.25],[113.5,45,62,0.4375],[113.5,66,62,0.25],[114,38,62,0.5],[114,69,62,1.75],[115,45,62,0.25],[115,54,62,0.25],[115,57,90,0.875],[115,62,90,0.875],[115.25,44,62,0.25],[115.5,45,62,0.4375],[116,35,62,0.5],[116,71,62,0.25],[116.5,73,62,0.25],[117,42,62,0.25],[117,50,62,0.25],[117,66,90,0.875],[117,74,90,0.25],[117.25,41,62,0.25],[117.5,42,62,0.4375],[117.5,76,90,0.25],[118,35,62,0.5],[118,78,62,0.25],[118.5,74,62,0.25],[119,42,62,0.25],[119,50,62,0.25],[119,66,90,0.875],[119,78,90,0.5],[119.25,41,62,0.25],[119.5,42,62,0.4375],[120,35,62,0.5],[120,77,62,0.25],[120.5,73,62,0.25],[121,42,62,0.25],[121,49,62,0.25],[121,66,90,0.875],[121,77,90,0.5],[121.25,41,62,0.25],[121.5,42,62,0.4375],[122,35,62,0.5],[122,76,62,0.25],[122.5,72,62,0.25],[123,42,62,0.25],[123,50,62,0.25],[123,66,90,0.875],[123,76,90,0.5],[123.25,41,62,0.25],[123.5,42,62,0.4375],[124,35,62,0.5],[124,71,62,0.25],[124.5,73,62,0.25],[125,42,62,0.25],[125,50,62,0.25],[125,66,90,0.875],[125,74,90,0.25],[125.25,41,62,0.25],[125.5,42,62,0.4375],[125.5,76,90,0.25],[126,35,62,0.5],[126,78,62,0.25],[126.5,74,62,0.25],[127,42,62,0.25],[127,50,62,0.25],[127,78,62,0.25],[127.25,41,62,0.25],[127.5,42,62,0.4375],[127.5,83,62,0.25],[128,38,62,0.5],[128,81,62,0.25],[128.5,78,62,0.25],[129,45,62,0.25],[129,54,62,0.25],[129,69,90,0.875],[129,74,90,0.25],[129.25,44,62,0.25],[129.5,45,62,0.4375],[129.5,78,90,0.25],[130,38,62,0.5],[130,81,62,1.75],[131,45,62,0.25],[131,54,62,0.25],[131,69,90,0.875],[131,74,90,0.875],[131.25,44,62,0.25],[131.5,45,62,0.4375],[132,42,62,0.5],[132,66,63,0.25],[132.5,68,63,0.25],[133,49,62,0.25],[133,58,62,0.25],[133,66,90,0.875],[133,70,64,0.25],[133.25,48,62,0.25],[133.5,49,62,0.4375],[133.5,71,64,0.25],[134,42,62,0.5],[134,73,64,0.25],[134.5,70,65,0.25],[135,49,62,0.25],[135,58,62,0.25],[135,66,90,0.875],[135,70,90,0.875],[135,73,65,0.875],[135.25,48,62,0.25],[135.5,49,62,0.4375],[136,38,62,0.5],[136,74,66,0.25],[136.5,70,66,0.25],[137,50,62,0.25],[137,58,62,0.25],[137,66,90,0.875],[137,70,90,0.875],[137,74,67,0.875],[137.25,49,62,0.25],[137.5,50,62,0.4375],[138,42,62,0.5],[138,73,67,0.25],[138.5,70,68,0.25],[139,49,62,0.25],[139,58,62,0.25],[139,66,90,0.875],[139,70,90,0.875],[139,73,68,0.875],[139.25,48,62,0.25],[139.5,49,62,0.4375],[140,42,62,0.5],[140,66,69,0.25],[140.5,68,69,0.25],[141,49,62,0.25],[141,58,62,0.25],[141,66,90,0.875],[141,70,69,0.25],[141.25,48,62,0.25],[141.5,49,62,0.4375],[141.5,71,70,0.25],[142,42,62,0.5],[142,73,70,0.25],[142.5,70,71,0.25],[143,49,62,0.25],[143,58,62,0.25],[143,66,90,0.875],[143,70,90,0.875],[143,73,71,0.875],[143.25,48,62,0.25],[143.5,49,62,0.4375],[144,38,62,0.5],[144,74,72,0.25],[144.5,70,72,0.25],[145,50,62,0.25],[145,58,62,0.25],[145,66,90,0.875],[145,70,90,0.875],[145,74,72,0.875],[145.25,49,62,0.25],[145.5,50,62,0.4375],[146,42,62,0.5],[146,73,73,1.75],[147,49,62,0.25],[147,58,62,0.25],[147,66,90,0.875],[147,70,90,0.875],[147.25,48,62,0.25],[147.5,49,62,0.4375],[148,42,62,0.5],[148,78,74,0.25],[148.5,80,75,0.25],[149,49,62,0.25],[149,58,62,0.25],[149,78,75,0.25],[149,82,75,0.25],[149.25,48,62,0.25],[149.5,49,62,0.4375],[149.5,83,76,0.25],[150,42,62,0.5],[150,85,76,0.25],[150.5,82,76,0.25],[151,49,62,0.25],[151,58,62,0.25],[151,78,77,0.5],[151,82,77,0.5],[151,85,77,0.5],[151.25,48,62,0.25],[151.5,49,62,0.4375],[152,38,62,0.5],[152,86,77,0.25],[152.5,82,78,0.25],[153,50,62,0.25],[153,58,62,0.25],[153,78,78,0.5],[153,82,78,0.5],[153,86,78,0.5],[153.25,49,62,0.25],[153.5,50,62,0.4375],[154,42,62,0.5],[154,85,79,0.25],[154.5,82,79,0.25],[155,49,62,0.25],[155,58,62,0.25],[155,78,79,0.5],[155,82,79,0.5],[155,85,79,0.5],[155.25,48,62,0.25],[155.5,49,62,0.4375],[156,42,62,0.5],[156,78,80,0.25],[156.5,80,81,0.25],[157,49,62,0.25],[157,58,62,0.25],[157,78,81,0.25],[157,82,81,0.25],[157.25,48,62,0.25],[157.5,49,62,0.4375],[157.5,83,81,0.25],[158,42,62,0.5],[158,85,82,0.25],[158.5,82,82,0.25],[159,49,62,0.25],[159,58,62,0.25],[159,78,82,0.5],[159,82,82,0.5],[159,85,82,0.5],[159.25,48,62,0.25],[159.5,49,62,0.4375],[160,38,62,0.5],[160,86,83,0.25],[160.5,82,83,0.25],[161,50,62,0.25],[161,58,62,0.25],[161,78,84,0.5],[161,82,84,0.5],[161,86,84,0.5],[161.25,49,62,0.25],[161.5,50,62,0.4375],[162,42,62,0.5],[162,85,84,1.75],[163,49,62,0.25],[163,58,62,0.25],[163,78,90,0.875],[163,82,90,0.875],[163.25,48,62,0.25],[163.5,49,62,0.4375],[164,35,62,0.2916666666666572],[164,59,86,0.25],[164.33333333333334,41,62,0.2916666666666572],[164.5,61,86,0.25],[164.66666666666666,42,62,0.2916666666666856],[165,50,62,0.2916666666666572],[165,54,86,0.25],[165,62,86,0.25],[165.33333333333334,41,62,0.2916666666666572],[165.5,64,86,0.25],[165.66666666666666,42,62,0.2916666666666856],[166,35,62,0.2916666666666572],[166,66,87,0.25],[166.33333333333334,41,62,0.2916666666666572],[166.5,62,87,0.25],[166.66666666666666,42,62,0.2916666666666856],[167,50,62,0.2916666666666572],[167,54,87,0.5],[167,66,87,0.5],[167.33333333333334,41,62,0.2916666666666572],[167.66666666666666,42,62,0.2916666666666856],[168,35,62,0.2916666666666572],[168,65,88,0.25],[168.33333333333334,41,62,0.2916666666666572],[168.5,61,88,0.25],[168.66666666666666,42,62,0.2916666666666856],[169,49,62,0.2916666666666572],[169,54,88,0.5],[169,65,88,0.5],[169.33333333333334,41,62,0.2916666666666572],[169.66666666666666,42,62,0.2916666666666856],[170,35,62,0.2916666666666572],[170,64,89,0.25],[170.33333333333334,41,62,0.2916666666666572],[170.5,60,89,0.25],[170.66666666666666,42,62,0.2916666666666856],[171,48,62,0.2916666666666572],[171,54,89,0.5],[171,65,89,0.5],[171.33333333333334,41,62,0.2916666666666572],[171.66666666666666,42,62,0.2916666666666856],[172,35,62,0.2916666666666572],[172,59,89,0.25],[172.33333333333334,41,62,0.2916666666666572],[172.5,61,90,0.25],[172.66666666666666,42,62,0.2916666666666856],[173,50,62,0.2916666666666572],[173,54,90,0.25],[173,62,90,0.25],[173.33333333333334,41,62,0.2916666666666572],[173.5,64,90,0.25],[173.66666666666666,42,62,0.2916666666666856],[174,35,62,0.2916666666666572],[174,66,90,0.25],[174.33333333333334,41,62,0.2916666666666572],[174.5,62,91,0.25],[174.66666666666666,42,62,0.2916666666666856],[175,50,62,0.2916666666666572],[175,59,91,0.25],[175,66,91,0.25],[175.33333333333334,41,62,0.2916666666666572],[175.5,71,91,0.25],[175.66666666666666,42,62,0.2916666666666856],[176,38,62,0.2916666666666572],[176,69,91,0.25],[176.33333333333334,44,62,0.2916666666666572],[176.5,66,92,0.25],[176.66666666666666,45,62,0.2916666666666856],[177,54,62,0.2916666666666572],[177,57,92,0.25],[177,64,92,0.25],[177.33333333333334,44,62,0.2916666666666572],[177.5,66,92,0.25],[177.66666666666666,45,62,0.2916666666666856],[178,38,62,0.2916666666666572],[178,69,92,1.75],[178.33333333333334,44,62,0.2916666666666572],[178.66666666666666,45,62,0.2916666666666856],[179,54,62,0.2916666666666572],[179,57,90,0.875],[179,64,90,0.875],[179.33333333333334,44,62,0.2916666666666572],[179.66666666666666,45,62,0.2916666666666856],[180,35,62,0.2916666666666572],[180,71,93,0.25],[180.33333333333334,41,62,0.2916666666666572],[180.5,73,94,0.25],[180.66666666666666,42,62,0.2916666666666856],[181,50,62,0.2916666666666572],[181,66,90,0.875],[181,74,94,0.25],[181.33333333333334,41,62,0.2916666666666572],[181.5,76,94,0.25],[181.66666666666666,42,62,0.2916666666666856],[182,35,62,0.2916666666666572],[182,78,94,0.25],[182.33333333333334,41,62,0.2916666666666572],[182.5,74,95,0.25],[182.66666666666666,42,62,0.2916666666666856],[183,50,62,0.2916666666666572],[183,66,90,0.875],[183,78,95,0.875],[183.33333333333334,41,62,0.2916666666666572],[183.66666666666666,42,62,0.2916666666666856],[184,35,62,0.2916666666666572],[184,77,95,0.25],[184.33333333333334,41,62,0.2916666666666572],[184.5,73,96,0.25],[184.66666666666666,42,62,0.2916666666666856],[185,50,62,0.2916666666666572],[185,66,90,0.875],[185,77,96,0.5],[185.33333333333334,41,62,0.2916666666666572],[185.66666666666666,42,62,0.2916666666666856],[186,35,62,0.2916666666666572],[186,76,96,0.25],[186.33333333333334,41,62,0.2916666666666572],[186.5,72,97,0.25],[186.66666666666666,42,62,0.2916666666666856],[187,50,62,0.2916666666666572],[187,66,90,0.875],[187,76,97,0.875],[187.33333333333334,41,62,0.2916666666666572],[187.66666666666666,42,62,0.2916666666666856],[188,35,62,0.2916666666666572],[188,71,97,0.25],[188.33333333333334,41,62,0.2916666666666572],[188.5,73,97,0.25],[188.66666666666666,42,62,0.2916666666666856],[189,47,62,0.5],[189,59,62,0.5],[189,74,98,0.25],[189.5,76,98,0.25],[190,45,62,0.5],[190,47,62,0.5],[190,57,62,0.5],[190,78,98,0.25],[190.5,74,98,0.25],[191,43,62,0.5],[191,47,62,0.5],[191,55,62,0.5],[191,71,90,0.875],[191,74,90,0.875],[191,78,99,0.25],[191.5,83,99,0.25],[192,42,62,0.875],[192,47,62,0.875],[192,54,62,0.875],[192,78,99,0.25],[192.5,74,99,0.25],[193,40,62,0.875],[193,47,62,0.875],[193,52,62,0.875],[193,71,90,0.875],[193,74,90,0.875],[193,78,100,0.25],[193.5,83,100,0.25],[194,38,62,0.875],[194,47,62,0.875],[194,50,62,0.875],[194,71,100,1.75],[195,37,62,0.875],[195,47,62,0.875],[195,49,62,0.875],[196,35,62,0.4375],[196,47,62,0.4375],[196,83,101,1.75],[196.5,45,62,0.25],[196.5,85,101,0.25],[197,43,62,0.25],[197,86,101,0.25],[197.5,42,62,0.25],[197.5,88,101,0.25],[198,35,62,0.4375],[198,47,62,0.4375],[198,83,90,1.75],[198,90,101,0.4375],[198.5,45,62,0.25],[198.5,86,101,0.25],[199,43,62,0.25],[199,90,101,0.5],[199.5,42,62,0.25],[200,35,62,0.4375],[200,47,62,0.4375],[200,83,90,1.75],[200,89,101,0.25],[200.5,45,62,0.25],[200.5,85,101,0.25],[201,43,62,0.25],[201,89,101,0.5],[201.5,42,62,0.25],[202,35,62,0.4375],[202,47,62,0.4375],[202,83,90,1.75],[202,88,101,0.25],[202.5,45,62,0.25],[202.5,84,101,0.25],[203,43,62,0.25],[203,88,101,0.5],[203.5,42,62,0.25],[204,35,62,0.4375],[204,47,62,0.4375],[204,83,101,1.75],[204.5,45,62,0.25],[204.5,85,101,0.25],[205,43,62,0.25],[205,86,101,0.25],[205.5,42,62,0.25],[205.5,88,101,0.25],[206,35,62,0.4375],[206,47,62,0.4375],[206,83,90,1.75],[206,90,101,0.25],[206.5,45,62,0.25],[206.5,86,101,0.25],[207,43,62,0.25],[207,90,101,0.25],[207.5,42,62,0.25],[207.5,95,101,0.25],[208,38,62,0.4375],[208,50,62,0.4375],[208,81,90,1.75],[208,86,90,1],[208,93,101,0.25],[208.5,49,62,0.25],[208.5,90,101,0.25],[209,47,62,0.25],[209,86,101,0.75],[209.5,45,62,0.25],[209.5,90,101,0.25],[210,38,62,0.4375],[210,50,62,0.4375],[210,81,90,1.75],[210,86,90,1.75],[210,93,101,1.75],[210.5,49,62,0.25],[211,47,62,0.25],[211.5,45,62,0.25],[212,35,62,0.4375],[212,47,62,0.4375],[212,83,101,1.75],[212.5,45,62,0.25],[212.5,85,101,0.25],[213,43,62,0.25],[213,86,101,0.25],[213.5,42,62,0.25],[213.5,88,101,0.25],[214,35,62,0.4375],[214,47,62,0.4375],[214,83,90,1.75],[214,90,101,0.4375],[214.5,45,62,0.25],[214.5,86,101,0.25],[215,43,62,0.25],[215,90,101,0.5],[215.5,42,62,0.25],[216,35,62,0.4375],[216,47,62,0.4375],[216,83,90,1.75],[216,89,101,0.4375],[216.5,45,62,0.25],[216.5,85,101,0.25],[217,43,62,0.25],[217,89,101,0.5],[217.5,42,62,0.25],[218,35,62,0.4375],[218,47,62,0.4375],[218,83,90,1.75],[218,88,101,0.4375],[218.5,45,62,0.25],[218.5,84,101,0.25],[219,43,62,0.25],[219,88,101,0.5],[219.5,42,62,0.25],[220,35,62,0.4375],[220,47,62,0.4375],[220,83,101,1.75],[220.5,45,62,0.25],[220.5,85,101,0.25],[221,43,62,0.25],[221,86,101,0.25],[221.5,42,62,0.25],[221.5,88,101,0.25],[222,35,62,0.4375],[222,47,62,0.4375],[222,83,90,1.75],[222,90,101,0.25],[222.5,45,62,0.25],[222.5,86,101,0.25],[223,43,62,0.25],[223,90,101,0.25],[223.5,42,62,0.25],[223.5,95,101,0.25],[224,35,62,0.4375],[224,47,62,0.4375],[224,81,90,1.75],[224,86,90,1],[224,93,101,0.25],[224.5,45,62,0.25],[224.5,90,101,0.25],[225,43,62,0.25],[225,86,101,0.75],[225.5,42,62,0.25],[225.5,90,101,0.25],[226,35,62,0.4375],[226,47,62,0.4375],[226,81,90,1.75],[226,86,90,1.75],[226,93,101,1.75],[226.5,45,62,0.25],[227,43,62,0.25],[227.5,42,62,0.25],[228,42,62,0.4375],[228,54,62,0.4375],[228,90,101,1.75],[228.5,52,62,0.25],[228.5,92,101,0.25],[229,50,62,0.25],[229,94,101,0.25],[229.5,49,62,0.25],[229.5,95,101,0.25],[230,42,62,0.4375],[230,54,62,0.4375],[230,85,90,0.875],[230,90,90,0.875],[230,97,101,0.4375],[230.5,52,62,0.25],[230.5,94,101,0.25],[231,50,62,0.25],[231,85,90,0.875],[231,90,90,0.875],[231,97,101,0.875],[231.5,49,62,0.25],[232,38,62,0.4375],[232,50,62,0.4375],[232,86,62,0.4375],[232,90,62,0.4375],[232,98,62,0.4375],[232.5,49,62,0.25],[232.5,94,62,0.25],[233,50,62,0.25],[233,86,62,0.875],[233,90,62,0.875],[233,98,62,0.875],[233.5,52,62,0.25],[234,42,62,0.4375],[234,54,62,0.4375],[234,85,62,0.4375],[234,90,62,0.4375],[234,97,62,0.4375],[234.5,52,62,0.25],[234.5,94,62,0.25],[235,50,62,0.25],[235,85,62,0.875],[235,90,62,0.875],[235,97,62,0.875],[235.5,49,62,0.25],[236,42,62,0.4375],[236,54,62,0.4375],[236,90,62,0.25],[236.5,52,62,0.25],[236.5,90,62,0.25],[236.5,91,62,0.25],[237,50,62,0.25],[237,90,62,0.25],[237,94,62,0.25],[237.5,49,62,0.25],[237.5,90,62,0.25],[237.5,95,62,0.25],[238,42,62,0.4375],[238,54,62,0.4375],[238,85,62,0.4375],[238,90,62,0.4375],[238,97,62,0.4375],[238.5,52,62,0.25],[238.5,85,62,0.25],[238.5,90,62,0.25],[238.5,94,62,0.25],[239,50,62,0.25],[239,85,62,0.875],[239,90,62,0.875],[239,97,62,0.875],[239.5,49,62,0.25],[240,38,62,0.4375],[240,50,62,0.4375],[240,86,62,0.4375],[240,90,62,0.4375],[240,98,62,0.4375],[240.5,49,62,0.25],[240.5,86,62,0.25],[240.5,90,62,0.25],[240.5,94,62,0.25],[241,50,62,0.25],[241,86,62,0.875],[241,90,62,0.875],[241,98,62,0.875],[241.5,52,62,0.25],[242,42,62,0.4375],[242,54,62,0.4375],[242,85,62,1.75],[242,90,62,1.75],[242,97,62,1.75],[242.5,52,62,0.25],[243,50,62,0.25],[243.5,49,62,0.25],[244,42,62,0.4375],[244,54,62,0.4375],[244,90,90,1.75],[244.5,53,62,0.25],[244.5,92,101,0.25],[245,51,62,0.25],[245,94,101,0.25],[245.5,49,62,0.25],[245.5,95,101,0.25],[246,42,62,0.4375],[246,54,62,0.4375],[246,85,90,0.875],[246,90,90,0.875],[246,97,101,0.4375],[246.5,53,62,0.25],[246.5,94,101,0.25],[247,51,62,0.25],[247,85,90,0.875],[247,90,90,0.875],[247,97,101,0.875],[247.5,49,62,0.25],[248,39,62,0.4375],[248,51,62,0.4375],[248,87,62,0.4375],[248,90,62,0.4375],[248,99,62,0.4375],[248.5,49,62,0.25],[248.5,94,62,0.25],[249,51,62,0.25],[249,87,62,0.875],[249,90,62,0.875],[249,99,62,0.875],[249.5,53,62,0.25],[250,42,62,0.4375],[250,54,62,0.4375],[250,85,62,0.4375],[250,90,62,0.4375],[250,97,62,0.4375],[250.5,53,62,0.25],[250.5,94,62,0.25],[251,51,62,0.25],[251,85,62,0.875],[251,90,62,0.875],[251,97,62,0.875],[251.5,49,62,0.25],[252,42,62,0.4375],[252,54,62,0.4375],[252,90,62,0.25],[252.5,53,62,0.25],[252.5,90,62,0.25],[252.5,91,62,0.25],[253,51,62,0.25],[253,90,62,0.25],[253,94,62,0.25],[253.5,49,62,0.25],[253.5,90,62,0.25],[253.5,95,62,0.25],[254,42,62,0.4375],[254,54,62,0.4375],[254,85,62,0.4375],[254,90,62,0.4375],[254,97,62,0.4375],[254.5,53,62,0.25],[254.5,85,62,0.25],[254.5,90,62,0.25],[254.5,94,62,0.25],[255,51,62,0.25],[255,85,62,0.875],[255,90,62,0.875],[255,97,62,0.875],[255.5,49,62,0.25],[256,39,62,0.4375],[256,51,62,0.4375],[256,86,62,0.4375],[256,90,62,0.4375],[256,98,62,0.4375],[256.5,49,62,0.25],[256.5,86,62,0.25],[256.5,90,62,0.25],[256.5,94,62,0.25],[257,51,62,0.25],[257,86,62,0.875],[257,90,62,0.875],[257,98,62,0.875],[257.5,53,62,0.25],[258,42,62,0.4375],[258,54,62,0.4375],[258,85,62,1.75],[258,90,62,1.75],[258,97,62,1.75],[258.5,53,62,0.25],[259,51,62,0.25],[259.5,49,62,0.25],[260,35,62,0.4375],[260,47,62,0.4375],[260,83,101,1.75],[260.5,45,62,0.25],[260.5,85,101,0.25],[261,43,62,0.25],[261,86,101,0.25],[261.5,42,62,0.25],[261.5,88,101,0.25],[262,35,62,0.4375],[262,47,62,0.4375],[262,83,90,1.75],[262,90,101,0.4375],[262.5,45,62,0.25],[262.5,86,101,0.25],[263,43,62,0.25],[263,90,101,0.875],[263.5,42,62,0.25],[264,35,62,0.4375],[264,47,62,0.4375],[264,83,90,1.75],[264,89,101,0.4375],[264.5,45,62,0.25],[264.5,85,101,0.25],[265,43,62,0.25],[265,89,101,0.5],[265.5,42,62,0.25],[266,35,62,0.4375],[266,47,62,0.4375],[266,83,90,1.75],[266,88,101,0.4375],[266.5,45,62,0.25],[266.5,84,101,0.25],[267,43,62,0.25],[267,88,101,0.5],[267.5,42,62,0.25],[268,35,62,0.4375],[268,47,62,0.4375],[268,83,101,1.75],[268.5,45,62,0.25],[268.5,85,101,0.25],[269,43,62,0.25],[269,86,101,0.25],[269.5,42,62,0.25],[269.5,88,101,0.25],[270,35,62,0.4375],[270,47,62,0.4375],[270,83,90,0.5],[270,90,101,0.25],[270.5,45,62,0.25],[270.5,83,101,1.25],[271,43,62,0.25],[271,90,101,0.25],[271.5,42,62,0.25],[271.5,95,101,0.25],[272,38,62,0.4375],[272,50,62,0.4375],[272,81,90,1.75],[272,86,90,1],[272,93,101,0.25],[272.5,49,62,0.25],[272.5,90,101,0.25],[273,45,62,0.25],[273,86,101,0.75],[273.5,43,62,0.25],[273.5,90,101,0.25],[274,38,62,0.4375],[274,50,62,0.4375],[274,81,90,1.75],[274,86,90,1.75],[274,93,101,1.75],[274.5,49,62,0.25],[275,45,62,0.25],[275.5,43,62,0.25],[276,35,62,0.4375],[276,47,62,0.4375],[276,83,62,0.25],[276.5,45,62,0.25],[276.5,83,62,0.25],[276.5,85,62,0.25],[277,43,62,0.25],[277,83,62,0.25],[277,86,62,0.25],[277.5,42,62,0.25],[277.5,83,62,0.25],[277.5,88,62,0.25],[278,35,62,0.4375],[278,47,62,0.4375],[278,83,62,0.4375],[278,90,62,0.4375],[278.5,45,62,0.25],[278.5,83,62,0.25],[278.5,86,62,0.25],[279,43,62,0.25],[279,83,62,0.5],[279,86,62,0.5],[279,90,62,0.5],[279.5,42,62,0.25],[280,35,62,0.4375],[280,47,62,0.4375],[280,83,62,0.4375],[280,89,62,0.4375],[280.5,45,62,0.25],[280.5,83,62,0.25],[280.5,85,62,0.25],[281,43,62,0.25],[281,83,62,0.5],[281,85,62,0.5],[281,89,62,0.5],[281.5,42,62,0.25],[282,35,62,0.4375],[282,47,62,0.4375],[282,83,62,0.4375],[282,88,62,0.4375],[282.5,45,62,0.25],[282.5,83,62,0.25],[282.5,84,62,0.25],[283,43,62,0.25],[283,83,62,0.5],[283,84,62,0.5],[283,88,62,0.5],[283.5,42,62,0.25],[284,35,62,0.4375],[284,47,62,0.4375],[284,83,62,0.25],[284.5,45,62,0.25],[284.5,83,62,0.25],[284.5,85,62,0.25],[285,43,62,0.25],[285,83,62,0.25],[285,86,62,0.25],[285.5,42,62,0.25],[285.5,83,62,0.25],[285.5,88,62,0.25],[286,35,62,0.4375],[286,47,62,0.4375],[286,83,62,0.25],[286,90,62,0.25],[286.5,45,62,0.25],[286.5,83,62,0.25],[286.5,86,62,0.25],[287,43,62,0.25],[287,83,62,0.25],[287,90,62,0.25],[287.5,42,62,0.25],[287.5,83,62,0.25],[287.5,95,62,0.25],[288,35,62,0.4375],[288,47,62,0.4375],[288,83,62,0.25],[288,90,62,0.25],[288.5,45,62,0.25],[288.5,83,62,0.25],[288.5,86,62,0.25],[289,43,62,0.25],[289,83,62,0.25],[289,90,62,0.25],[289.5,42,62,0.25],[289.5,83,62,0.25],[289.5,95,62,0.25],[290,35,62,0.4375],[290,47,62,0.4375],[290,83,62,1.5729166666666856],[290.5,45,62,0.25],[291,43,62,0.25],[291.5,42,62,0.25],[292,35,62,0.875],[292,47,62,0.875],[292.8229166666667,92,62,0.0546875],[292.8802083333333,93,62,0.0546875],[292.9348958333333,94,62,0.0546875],[293,50,62,0.5],[293,53,62,0.5],[293,56,62,0.5],[293,59,62,0.5],[293,86,63,0.3229166666666856],[293,95,63,0.3229166666666856],[296,35,62,0.875],[296,47,62,0.875],[296.8229166666667,92,63,0.0546875],[296.8802083333333,93,63,0.0546875],[296.9348958333333,94,63,0.0546875],[297,50,62,0.5],[297,53,62,0.5],[297,56,62,0.5],[297,59,62,0.5],[297,86,63,0.5],[297,95,63,0.5],[300,43,62,0.875],[300,55,62,0.875],[300,71,63,0.25],[300.5,73,63,0.25],[301,50,62,0.875],[301,55,62,0.875],[301,59,62,0.875],[301,74,63,0.25],[301.5,76,63,0.25],[302,42,62,0.875],[302,54,62,0.875],[302,78,63,0.25],[302.5,74,63,0.25],[303,50,62,0.875],[303,54,62,0.875],[303,59,62,0.875],[303,78,63,0.25],[303.5,83,63,0.25],[304,30,62,0.875],[304,42,62,0.875],[304,82,63,0.25],[304.5,78,63,0.25],[305,49,62,0.875],[305,54,62,0.875],[305,58,62,0.875],[305,82,63,0.25],[305.5,85,63,0.25],[306,35,62,0.875],[306,47,62,0.875],[306,83,63,1.5729166666666856],[307,50,62,0.875],[307,54,62,0.875],[307,59,62,0.875],[308,35,62,0.875],[308,47,62,0.875],[308.8229166666667,92,63,0.0546875],[308.8802083333333,93,63,0.0546875],[308.9348958333333,94,63,0.0546875],[309,50,62,0.5],[309,53,62,0.5],[309,56,62,0.5],[309,59,62,0.5],[309,86,63,0.3229166666666856],[309,95,63,0.3229166666666856],[312,35,62,0.875],[312,47,62,0.875],[312.8229166666667,92,63,0.0546875],[312.8802083333333,93,63,0.0546875],[312.9348958333333,94,63,0.0546875],[313,50,62,0.5],[313,53,62,0.5],[313,56,62,0.5],[313,59,62,0.5],[313,86,63,0.5],[313,95,63,0.5],[316,43,62,0.875],[316,55,62,0.875],[316,83,63,0.25],[316.5,85,63,0.25],[317,50,62,0.875],[317,55,62,0.875],[317,59,62,0.875],[317,86,63,0.25],[317.5,88,63,0.25],[318,42,62,0.875],[318,54,62,0.875],[318,90,63,0.25],[318.5,86,63,0.25],[319,50,62,0.875],[319,54,62,0.875],[319,59,62,0.875],[319,90,63,0.25],[319.5,95,63,0.25],[320,30,62,0.875],[320,42,62,0.875],[320,94,63,0.25],[320.5,90,63,0.25],[321,49,62,0.875],[321,54,62,0.875],[321,58,62,0.875],[321,94,63,0.25],[321.5,97,63,0.25],[322,35,62,0.875],[322,47,62,0.875],[322,95,63,1.5729166666666856],[323,50,62,0.875],[323,54,62,0.875],[323,59,62,0.875],[324,35,62,0.875],[324,47,62,0.875],[324.8229166666667,92,63,0.0546875],[324.8802083333333,93,63,0.0546875],[324.9348958333333,94,63,0.0546875],[325,50,62,0.5],[325,53,62,0.5],[325,56,62,0.5],[325,59,62,0.5],[325,86,63,0.3229166666666856],[325,95,63,0.3229166666666856],[328,35,62,0.875],[328,47,62,0.875],[328.8229166666667,92,63,0.0546875],[328.8802083333333,93,63,0.0546875],[328.9348958333333,94,63,0.0546875],[329,50,62,0.5],[329,53,62,0.5],[329,56,62,0.5],[329,59,62,0.5],[329,86,63,0.3229166666666856],[329,95,63,0.3229166666666856],[332,35,62,0.875],[332,47,62,0.875],[332.8229166666667,92,63,0.0546875],[332.8802083333333,93,63,0.0546875],[332.9348958333333,94,63,0.0546875],[333,50,62,0.5],[333,53,62,0.5],[333,56,62,0.5],[333,59,62,0.5],[333,86,62,0.6979166666666856],[333,95,62,0.6979166666666856],[333.8229166666667,92,62,0.0546875],[333.8802083333333,93,62,0.0546875],[333.9348958333333,94,62,0.0546875],[334,50,62,0.5],[334,53,62,0.5],[334,56,62,0.5],[334,59,62,0.5],[334,86,62,0.6979166666666856],[334,95,62,0.6979166666666856],[334.8229166666667,92,62,0.0546875],[334.8802083333333,93,62,0.0546875],[334.9348958333333,94,62,0.0546875],[335,50,62,0.5],[335,53,62,0.5],[335,56,62,0.5],[335,59,62,0.5],[335,86,62,0.6979166666666856],[335,95,62,0.6979166666666856],[335.8229166666667,92,62,0.0546875],[335.8802083333333,93,62,0.0546875],[335.9348958333333,94,62,0.0546875],[336,50,62,0.5],[336,53,62,0.5],[336,56,62,0.5],[336,59,62,0.5],[336,86,62,0.6979166666666856],[336,95,62,0.6979166666666856],[336.875,92,64,0.0546875],[336.9322916666667,93,65,0.0546875],[336.9869791666667,94,65,0.0546875],[337,50,62,0.5],[337,53,62,0.5],[337,56,62,0.5],[337,59,62,0.5],[337.0520833333333,86,65,0.6979166666666856],[337.0520833333333,95,65,0.6979166666666856],[337.9270833333333,92,68,0.0546875],[337.984375,93,68,0.0546875],[338,50,62,0.5],[338,53,62,0.5],[338,56,62,0.5],[338,59,62,0.5],[338.0390625,94,68,0.0546875],[338.1041666666667,86,68,0.6979166666666288],[338.1041666666667,95,68,0.6979166666666288],[338.9791666666667,92,71,0.0546875],[339,50,62,0.5],[339,53,62,0.5],[339,56,62,0.5],[339,59,62,0.5],[339.0364583333333,93,71,0.0546875],[339.0911458333333,94,71,0.0546875],[339.15625,86,72,0.6979166666666856],[339.15625,95,72,0.6979166666666856],[342,35,62,0.21875],[342.25,47,62,0.21875],[342.5,35,62,0.21875],[342.75,47,62,0.21875],[343,35,62,0.21875],[343.25,47,62,0.21875],[343.5,35,62,0.21875],[343.75,47,62,0.21875],[344,35,62,0.21875],[344.25,47,62,0.21875],[344.5,35,62,0.21875],[344.75,47,62,0.21875],[345,35,62,0.21875],[345.25,47,62,0.21875],[345.5,35,62,0.21875],[345.75,47,71,0.21875],[346,35,81,0.21875],[346.25,47,90,0.21875],[346.5,35,90,0.21875],[346.75,47,90,0.21875],[347,35,90,0.21875],[347.25,47,90,0.21875],[347.5,35,90,0.21875],[347.75,47,90,0.21875],[348,23,101,0.875],[348,35,101,0.875],[348.9791666666667,92,101,0.0546875],[349,47,101,0.5],[349,50,101,0.5],[349,54,101,0.5],[349,59,101,0.5],[349.0364583333333,93,101,0.0546875],[349.0911458333333,94,101,0.0546875],[349.15625,86,101,0.875],[349.15625,95,101,0.875]];var E1=[0];for(let J=0;J<353;J++){let Q=J<4?106:J<196?118+J*0.113:154+(J-196)*0.19;E1.push(E1[J]+60/Q*(J>=339&&J<342?1.4:1))}var a4=(J)=>E1[Math.floor(J)]+J%1*(E1[Math.floor(J)+1]-E1[Math.floor(J)]),P6=[];for(let[J,Q,W,$]of B$){if(P6.at(-1)?.q!==J)P6.push({q:J,t:a4(J),accent:J%2===0,notes:[]});P6.at(-1).notes.push({key:Q,force:W/100,duration:a4(J+$)-a4(J)})}var C7=2.85,M8=P6.findIndex((J)=>J.q===332),j9=P6.at(-1).t;class r4{time=0;index=0;offset=C7;ending=!1;end=1/0;revision=0;hits=[];get next(){return this.at(this.index)}at(J){return J>=P6.length?1/0:this.offset+P6[J].t}nextBeat(J=this.time){for(let Q=this.index;Q<P6.length;Q++)if(P6[Q].accent&&this.at(Q)>=J)return this.at(Q);return this.ending?1/0:this.offset+j9+3.4}finish(){if(this.ending)return;this.ending=!0;let J=P6.findIndex((Q,W)=>W>=this.index&&Q.q%4===0&&this.at(W)>this.time+0.84);if(J>=0&&J<M8)this.cut=J;this.end=this.cut!=null?this.at(J)+j9-P6[M8].t:this.offset+j9}resume(){if(!this.ending)return;if(this.ending=!1,this.end=1/0,this.index===P6.length)this.restart()}restart(){this.offset=Math.max(this.time+0.95,this.offset+j9+3.4),this.index=0,this.revision++}advance(J,Q,W){while(this.next<=J){let $=this.next;if($>this.time)Q($-this.time,$);if(this.time=$,this.index===this.cut)this.index=M8,this.offset=$-P6[M8].t,this.revision++,this.cut=null;let Z={...P6[this.index++],t:$};if(this.hits.unshift(Z),this.hits.length>16)this.hits.pop();if(W(Z),this.index===P6.length&&!this.ending)this.restart()}if(this.time<J)Q(J-this.time,J);this.time=J}upcoming(J,Q){let W=this.offset;for(let $=this.index;$<P6.length&&W+P6[$].t<=J;$++){if($===this.cut)W+=P6[$].t-P6[M8].t,$=M8;Q(P6[$],W+P6[$].t)}}}function k$(J){if(J<-0.183||J>0.28)return 0;if(J<0)return(1+J/0.183)**2;if(J<0.028)return 1;return((0.28-J)/0.252)**2}function _$(J){return J.accent?0:1+Math.floor(J.q*2)%4}function z$(J,Q){return{x:J,d:Q,y:0,vx:0,vd:0,vy:0,state:"walk",i:0,stride:0,yaw:0,land:-10,ready:0,passed:0,blows:0,blocked:0,dir:1}}var V8=15.8,C$=(J)=>J<0?-1:1,P$=5.56,v9=4.94,I$=(J,Q)=>R8(J,Q)-2.82,Y5=(J)=>J.state==="walk";class t4{music=new r4;time=0;player=z$(0,0);e=z$(-1.04,3.54);yaw=0;pitch=-0.125;foot=0;events=[];impulses=[];seen=new Set;passages=T9();call=-10;accent=-10;sitAt=-1/0;seated=!1;seatMix=0;leftSeat=!1;peak=0;shakes=0;chapterAt=0;direction=1;constructor(){this.e.yaw=0.27}line(J,Q,W="warm",$=3.45){if(this.seen.has(J))return;this.seen.add(J),this.subtitle=Q,this.until=this.time+$,this.events.push({face:W,seconds:$})}get nearbyPassage(){if(!Y5(this.player)||this.player.dash)return null;return S9(this,this.player,this.direction,1.34)}act(){let J=this.player;if(this.seated){this.stand();return}let Q=this.nearbyPassage;if(Q){J.blocked=0,J.dash={gate:Q,dir:this.direction};return}if(this.byEdge){if(this.leftSeat)this.sit()}else if(J.state==="low")this.hold=!0;else if(J.state==="charge"||Y5(J)&&Z6[J.i].b-J.d<2.8)this.accent=this.time,this.events.push({fx:"felt"});else if(Y5(J)&&this.near)this.call=this.time,this.events.push({face:"smile",seconds:1.55,quiet:!0})}get byEdge(){let J=this.player;return Y5(J)&&J.i===m6&&J.d>=N2-5.7}sit(J={}){let Q=this.player;this.seated=!0,this.sitAt=this.time,this.music.finish(),this.startSeat={d:Q.d,x:Q.x,yaw:this.yaw,pitch:this.pitch},this.seatInput={x:J.x||0,z:J.z||0},this.touch=null,this.manualSeat=!1,this.restore=0,Q.vx=Q.vd=0,this.events.push({fx:"felt"})}stand(){this.seated=!1,this.leftSeat=!0,this.restore=this.manualSeat?0:this.time+0.8,this.music.resume(),this.until=0}get near(){return q8(this.e.x-this.player.x,this.e.d-this.player.d)<5}get hint(){let J=this.player;if(this.seated)return"Stand up";if(this.nearbyPassage)return"Dash";if(J.inside||J.dash)return"";if(J.state==="low")return"To ribbon";if(J.state==="charge"||Y5(J)&&J.i<m6&&Z6[J.i].b-J.d<2.8)return this.time-this.accent<1.6?"Ready":"Higher";if(this.byEdge)return this.leftSeat?"Sit together":"";return Y5(J)&&this.near?"Call out":""}get creditsOpacity(){if(!this.seated||this.creditsAt==null||this.creditsAt<this.sitAt)return 0;let J=this.time-this.creditsAt;return N6(0,1.2,J)*N6(9,7.3,J)}get beat(){return this.music.hits.find((J)=>J.accent)?.t??-42}opening(J){if(J===F2[0])return N6(C7,C7+1.04,this.time);return this.passages.find((Q)=>Q.d===J).lift}plan(){let J=this.player,Q=this.e,W=this.time;if(Q.help=!1,Q.offer=!1,J.state==="low"||J.state==="climb"){let X=J.gap+(J.dir>0?1:0),U=Z6[X];if(Q.i===X&&Y5(Q)){let E=J.dir>0?U.a+0.32:U.b-0.32,G=J.bank*4.76;if(Q.help=q8(Q.x-G,Q.d-E)<0.35,Q.help)this.line("ribbon","I’ve got you. Try again.","focused");return[G,E]}return[J.bank*3.3,Q.i<X?Z6[Q.i].b+3:Z6[Q.i].a-3]}let $=Z6[Q.i];if(Q.i===m6&&J.i===m6&&(this.direction>0||this.seated))return[-0.96,N2-0.28];if(Q.i===0&&J.i===0&&this.direction===1&&W>C7-0.14&&W<C7+0.74)return[-1.52,6.2];if(W<this.call+1.48&&Q.i===J.i&&Y5(J))return[Q.x,Q.d];if(Q.i===0&&J.i===0&&this.direction<0)return[-1.04,M6(J.d-2,-2.14,6)];if(W<C7-0.14)return[-1.04,3.54];if(Q.i!==J.i){if(Q.i===J.i+this.direction){let X=this.direction>0?$.a+1.47:$.b-1.47;return Q.offer=r5(X-Q.d)<0.56,[this.direction*1.74*(Q.i%2?1:-1),X]}return[-1.54,Q.i>J.i?$.a-3:$.b+3]}let Z=this.direction,K=Z>0?$.b:$.a,H=Z>0?H1(K+3,g5(J.d+5.3,$.i===0?13:$.a+3.1)):g5(K-3,J.d-4.9);return[(Q.i%2?-1:1)*-2.27+Y6(Q.i*0.95+H*0.195)*0.42,H]}tick(J,Q={}){let W=Q.x||0,$=Q.z||0;if(W||$)this.hold=!1;if(this.seated){if(!W&&!$)this.seatInput=null;else if(!this.seatInput||W*this.seatInput.x+$*this.seatInput.z<=0)this.stand()}if(Q.yaw||Q.pitch)this.restore=0,this.manualSeat=!0;this.yaw+=Q.yaw||0,this.pitch=M6(this.pitch+(Q.pitch||0),-1.44,1.36),this.guiding=!!Q.guide||!!this.hold;let Z=this.time+J;this.music.advance(Z,(K,H)=>{let Y=Math.ceil(K*120-0.00000001),X=K/Y;for(let U=Y-1;U>=0;U--)this.time=H-X*U,this.move(X,Q)},(K)=>this.strike(K))}strike(J){if(J.q===0)this.line("sky","Look how much space there is in here.","curious",4.15);if(!J.accent)return;for(let Q of[this.player,this.e])if(Q.state==="charge"&&J.t+0.000001>=Q.ready){let W=Q===this.player&&this.time-this.accent<1.65,$=W&&this.time-this.accent<0.27,Z=Q.i+Q.dir,K=$&&Q.dir>0&&[0,3,4].includes(Q.i);if(K)Z++;let H=Z6[Z],Y=Q.dir>0?H.a+2.03:H.b-2.03,X=K?10.4:W?7.2:3.85+0.22*Q.gap;Q.vy=Math.sqrt(2*V8*(X+g5(0,H.y-Q.y)));let U=(Q.vy+Math.sqrt(Q.vy*Q.vy-2*V8*(H.y-Q.y)))/V8;if(Q.vd=(Y-Q.d)/U,Q.vx*=0.3,Object.assign(Q,{state:"fly",duration:U,dest:Z,start:J.t,high:W,shortcut:K,initial:Q.vy}),this.impulses.unshift({t:J.t,d:Q.d,x:U1(Q.x),gap:Q.gap,who:Q===this.e?"e":"p",high:W,shortcut:K}),this.impulses.length=H1(8,this.impulses.length),Q===this.player){if(this.shakes=0.88,this.accent=-10,K)this.line("high","Wait, you can do that?","amused")}}}move(J,Q){let W=this.player,$=this.e,Z=this.time;this.shakes*=Math.exp(-J*6.7),this.seatMix=c6(this.seatMix,this.seated?1:0,J,3);let K=0,H=0;if(Z<this.restore&&!this.guiding)this.yaw=Y1(this.yaw,this.startSeat.yaw,1-Math.exp(-J*12)),this.pitch=c6(this.pitch,this.startSeat.pitch,J,12);let Y=Q.fast?o4:i4;if(M$(this,Z),this.seated){let O=r5(this.startSeat.x-0.12),R=N6(this.sitAt,this.sitAt+g5(1.6,O*0.46),Z),D=this.startSeat.x<-0.7?0.66*Y6(X6*R):0;if(W.d=H5(this.startSeat.d,N2,R)-D,W.x=H5(this.startSeat.x,0.12,R),W.vx=W.vd=0,Z<this.sitAt+1.52&&!this.manualSeat)this.yaw=Y1(this.yaw,1.535,1-Math.exp(-J*3.1)),this.pitch=c6(this.pitch,-0.355,J,3);if(Z>this.music.end+0.45&&!this.touch)this.touch=Z,this.events.push({fx:"touch"});if(Z>this.music.end+1.52)this.line("secret","It’s still ringing here.","warm",4.7)}else if(this.guiding){let O=W.i===m6?N2:Z6[W.i].b+4;if(K=M6((0.02-W.x)*2.8,-3.65,3.65),H=M6((O-W.d)*3,-1.76,1.76),W.state==="low")H=W.dir*3.8;let R=S9(this,W,1);if(R&&!W.dash)H=M6((R.d-R.line-W.d-0.34)*7,0,1.76);let D=$.d-W.d,C=Q.tall?0.68:0.31,V=!R&&!W.inside&&D>0.35&&D<13?M6(-O8($.x-W.x,g5(Q.tall?2.45:4,D)),-C,C):0;this.yaw=Y1(this.yaw,V,1-Math.exp(-J*3.6));let _=$.state==="fly"&&Y5(W)&&D>2&&D<22,I=_?M6(O8($.y-W.y-0.37,D),-0.12,0.51):-0.13;this.pitch=c6(this.pitch,W.state==="fly"?-0.28:W.state==="low"?0.13:I,J,_?7:4)}else{let O=Q.x||0,R=Q.z||0,D=a5(this.yaw),C=Y6(this.yaw),V=Y/g5(1,q8(O,R));K=(O*D-R*C)*V,H=(R*D+O*C)*V}if(this.guiding&&Y5(W))this.direction=1;if(W.dash)if(H*W.dash.dir<-0.4)W.dash=null;else H=W.dash.dir*o4,K=0;if(r5(H)>0.24&&Y5(W))this.direction=Math.sign(H);if(H*W.blocked<=0.03)W.blocked=0;let X=W.i;if(this.integrate(W,J,K,H),!this.seated){if(W.d<N2-1.45)this.leftSeat=!1;if(this.byEdge&&!this.leftSeat&&W.d>=N2-0.52)this.sit(Q)}if(W.i!==X)this.chapterAt=Z,this.peak=g5(this.peak,W.i);if(Y5(W)){if(this.foot+=W.stride*J,this.foot>0.84)this.foot-=0.84,this.events.push({fx:"foot"})}let[U,E]=this.plan();if(Y5($)){if($.i===W.i&&!$.help){for(let D of this.passages)if(r5(E-D.d)<D.line+0.18)E=D.d+this.direction*(D.line+0.22)}let O=E>=$.d?1:-1,R=S9(this,$,O,0.8);if(R&&(E-R.d)*O>-R.line){let D=(R.d-$.d)*O;if(R.canStart(D,4.6)&&D<=R.line+0.12)$.dash={gate:R,dir:O};else E=R.d-O*R.line}if($.dash)E=$.dash.gate.d+$.dash.dir*($.dash.gate.line+0.96),U=$.x,$.help=$.offer=!1}let G=q8(U-$.x,E-$.d),N=H1(5,($.i===W.i&&Y5(W)&&!$.help?3.23:4.94)/g5(G,0.01)),F=G>0.14,q=F?O8(U-$.x,$.d-E):O8(W.x-$.x,$.d-W.d);if($.state==="fly"||$.state==="charge")q=$.dir>0?X6:0;if($.i===m6&&W.i===m6&&!F)q=X6-0.31;if($.help)q=W.dir>0?0:X6;$.yaw=Y1($.yaw,q,1-Math.exp(-J*8));let M=g5(0,a5(q-$.yaw));if(this.integrate($,J,(U-$.x)*N*M,$.dash?$.dash.dir*4.85:(E-$.d)*N*M),$.mode=$.state==="fly"?"jump":$.help?"kneel":$.stride>0.105?$.stride>2.67?"run":"walk":"idle",Y5($)&&$.i===m6&&r5($.d-(N2-0.28))<0.17){if($.mode=Z<this.music.end-1.65?"idle":Z<this.music.end+0.7?"kneel":"sit",!this.seated)$.mode="idle"}if(this.seated&&$.mode==="sit"&&this.seen.has("secret")&&Z>=this.until)this.creditsAt??=Z;if($.mode==="idle"&&Z>9&&Z%13<3.6&&!$.offer)$.mode="watch"}integrate(J,Q,W,$){let Z=this.time,K=Z6[J.i],H=J===this.player,Y=J.d,X=J.x;if(J.stride=0,J.state==="recoil"){D$(this,J);return}if(J.state==="walk"){if(J.vx=c6(J.vx,W,Q,14),J.vd=c6(J.vd,$,Q,14),J.x=M6(J.x+Q*J.vx,-6.14,6.14),J.d+=Q*J.vd,!J.i)J.d=g5(-3.52,J.d);if(J.i===m6)J.d=H1(N2,J.d);let U=F2[0];if(r5(J.d-U)<0.91&&this.opening(U)<0.52)J.d=U+0.91*C$(Y-U);if(V$(this,J,Y))return;if(J.stride=q8(J.x-X,J.d-Y)/Q,J.y=K.y,J.d>K.b||J.d<K.a)if(J.dir=J.d>K.b?1:-1,J.gap=J.i-(J.dir===-1?1:0),r5(J.x)>v9)this.drop(J);else J.state="charge",J.ready=Z+0.24,J.start=Z,J.launch=this.music.nextBeat(J.ready)}else if(J.state==="charge"){let U=J.dir>0?K.b:K.a;if(J.x=c6(J.x,M6(U1(J.x)+W*0.13,-v9,v9),Q,6.7),J.d=c6(J.d,U+J.dir*1.15,Q,7.3),J.y=R8(J.gap,J.d)+w9(Z-J.start,J.launch-Z),$*J.dir<-0.5){if(J.d-=J.dir*Q*7,J.brake=(J.brake||0)+Q,J.brake>0.14)J.state="walk",J.brake=0,J.d=U-J.dir*0.25,J.y=K.y,J.vd=$}else J.brake=0}else if(J.state==="fly"){let U=Z-J.start;if(J.vx=c6(J.vx,W*0.85,Q,4),J.x=M6(J.x+J.vx*Q,-6.12,6.12),J.d+=J.vd*Q,J.y+=J.vy*Q-V8*Q*Q/2,J.vy-=V8*Q,U>=J.duration-0.000001){let E=Z6[J.dest];if(r5(J.x)>v9&&H)J.gap=J.dest-(J.dir>0?1:0),this.drop(J);else this.land(J,J.dest,M6(J.d,E.a+0.2,E.b-0.2))}}else if(J.state==="low"){let U=Z6[J.gap],E=Z6[J.gap+1];if(J.d=M6(J.d+$*Q,U.b+0.67,E.a-0.67),J.vy-=V8*Q,J.y=g5(I$(J.gap,J.d),J.y+J.vy*Q),J.x=c6(J.x,J.bank*P$,Q,6.9),J.y===I$(J.gap,J.d)){if(J.vy<-2)this.events.push({fx:"felt"});if(J.vy=0,r5($)>0.1)J.dir=Math.sign($);if((J.dir>0?E.a-J.d:J.d-U.b)<1.02&&r5($)>0.1)J.state="climb",J.start=Z,J.from=J.d,J.bottom=J.y,this.events.push({fx:"felt"})}}else{let U=J.gap+(J.dir>0?1:0),E=Z6[U],G=(Z-J.start)/1.85;if(J.y=H5(J.bottom,E.y,N6(0,0.86,G))+0.07*Y6(G*X6*6),J.x=H5(J.bank*P$,J.bank*3.94,N6(0.58,1,G)),J.d=H5(J.from,(J.dir>0?E.a:E.b)+J.dir*1.84,N6(0.62,1,G)),G>=1)this.land(J,U,J.d),this.hold=!1}}land(J,Q,W){if(Object.assign(J,{state:"walk",i:Q,d:W,y:Z6[Q].y,land:this.time,vx:0,vd:0,vy:0}),J===this.player)this.shakes=0.69,this.events.push({fx:"land"})}drop(J){if(J.state="low",J.bank=C$(J.x),J.vy=-1.24,J.d=M6(J.d,Z6[J.gap].b+0.93,Z6[J.gap+1].a-0.93),J===this.player)this.shakes=0.4}}var zE=(J)=>"key"+["C","Ds","Fs","A"][J%4]+(1+Math.floor(J/4));function CE(J){let Q=J.getChannelData(0),W=J.sampleRate*0.105,$=0;while($<W&&Math.abs(Q[$])<0.003)$++;return Math.max(0,$/J.sampleRate-0.0018)}class e4{enabled=!0;scheduled=-1;bank=[];async prepare(J){let Q=new OfflineAudioContext(2,1,44100);await Promise.all(Array.from({length:26},async(W,$)=>{let Z=atob(J[zE($)].split(",")[1]),K=Uint8Array.from(Z,(Y)=>Y.charCodeAt(0)),H=await Q.decodeAudioData(K.buffer);this.bank.push({sound:H,key:24+$*3,offset:CE(H)})})),this.bank.sort((W,$)=>W.key-$.key)}unlock(){if(this.ctx){this.ctx.resume();return}let J=this.ctx=new AudioContext({latencyHint:"interactive"});J.resume(),this.start=J.currentTime,this.main=J.createGain(),this.main.gain.value=+this.enabled,this.main.connect(J.destination),this.bus=J.createGain(),this.bus.gain.value=0.78,this.bus.connect(this.main);let Q=J.createBuffer(2,Math.floor(J.sampleRate*2.7),J.sampleRate);for(let Y=0;Y<2;Y++){let X=Q.getChannelData(Y),U=0;for(let E=0;E<Q.length;E++){let G=E/J.sampleRate;U=U*0.69+0.31*(Math.random()*2-1),X[E]=G>0.023?U*Math.exp(-G*2.75):0}}let W=J.createConvolver(),$=J.createGain();W.buffer=Q,$.gain.value=0.32,this.bus.connect(W).connect($).connect(this.main),this.noise=J.createBuffer(1,J.sampleRate,J.sampleRate);let Z=this.noise.getChannelData(0);for(let Y=0;Y<Z.length;Y++)Z[Y]=Math.random()*2-1;this.air=J.createGain(),this.air.gain.value=0.0001;let K=J.createBufferSource(),H=J.createBiquadFilter();K.buffer=this.noise,K.loop=!0,H.frequency.value=445,K.connect(H).connect(this.air).connect(this.bus),K.start()}now(){let J=this.ctx,Q=J.getOutputTimestamp?.(),W=Q?.performanceTime>0&&J.state==="running"?Q.contextTime+M6((performance.now()-Q.performanceTime)*0.001,0,0.065):J.currentTime-(J.outputLatency||J.baseLatency||0);return Math.max(0,Math.min(J.currentTime,W)-this.start)}switch(){if(this.enabled=!this.enabled,this.ctx)this.main.gain.setTargetAtTime(+this.enabled,this.ctx.currentTime,0.018)}tap(J,Q,W,$){let Z=this.ctx,K=Z.createBufferSource(),H=Z.createGain(),Y=Z.createBiquadFilter();K.buffer=this.noise,Y.frequency.value=W,Y.Q.value=0.8,H.gain.setValueAtTime(Q,J),H.gain.exponentialRampToValueAtTime(0.0001,J+$),K.connect(Y).connect(H).connect(this.bus),K.start(J,Math.random()*0.25,$)}fx(J){let Q=this.ctx.currentTime;if(J==="bump")this.tap(Q,1.36,171,0.47),this.tap(Q+0.018,0.46,950,0.2);if(J==="land")this.tap(Q,0.54,172,0.31);if(J==="foot")this.tap(Q,0.09,680,0.12);if(J==="felt")this.tap(Q,0.14,1250,0.38);if(J==="touch")this.tap(Q,0.15,335,0.43)}play(J,Q,W,$){let Z=this.ctx,{key:K,force:H,duration:Y}=J,X=this.bank[M6(Math.round((K-24)/3),0,25)],U=Z.createBufferSource(),E=Z.createGain(),G=Z.createBiquadFilter();U.buffer=X.sound,U.playbackRate.value=2**((K-X.key)/12);let N=$?1.18:K<45?0.16:0.106,F=$?1.1:Y+0.034;G.frequency.value=Math.min(16800,1450+H**3*10900+40*(K-50)),E.gain.setValueAtTime(H**1.65*W,Q),E.gain.setTargetAtTime(0.000001,Q+F,N),U.connect(G).connect(E).connect(this.bus),U.start(Q,X.offset),U.stop(Q+F+N*7)}tick(J){let Q=this.ctx,W=(J.seated?0.002:0.012)+Math.min(0.33,Math.abs(J.player.vy)*0.016+(J.player.state==="fly"?0.08:0));this.air.gain.setTargetAtTime(W,Q.currentTime,0.102),J.music.upcoming(Q.currentTime-this.start+0.58,($,Z)=>{if(Z<=this.scheduled+0.00001)return;this.scheduled=Z;let K=this.start+Z,H=0.72/Math.sqrt(Math.max(1,$.notes.length*0.72));for(let Y of $.notes)this.play(Y,K,H,$.q>=349);if($.accent)this.tap(K,0.285,145,0.24);if($.q===0)this.tap(K,0.22,480,0.59);if(this.inspect)this.inspect(Z,K-Q.currentTime,$)})}}function w$(J,Q=!1){let W=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new C6;X.morphTargetsRelative=Y;let U=0;for(let E=0;E<J.length;++E){let G=J[E],N=0,F=0;if(W!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in G.attributes){if(!$.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if(K[q]===void 0)K[q]=[];K[q].push(G.attributes[q]),N++}if(N!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of attributes."),null;if(Y!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in G.morphAttributes){if(!Z.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+".  .morphAttributes must be consistent throughout all geometries."),null;if(G.morphAttributes[q].length!==J[0].morphAttributes[q].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+'. All geometries must have the same number of morph targets for the "'+q+'" morph attribute.'),null;if(H[q]===void 0)H[q]=[];H[q].push(G.morphAttributes[q]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let q;if(W)q=G.index.count;else if(G.attributes.position!==void 0)q=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+E+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,q,E),U+=q}}if(W){let E=0,G=[];for(let N=0;N<J.length;++N){let F=J[N].index;for(let q=0;q<F.count;++q)G.push(F.getX(q)+E);E+=J[N].attributes.position.count}X.setIndex(G)}for(let E in K){let G=A$(K[E]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" attribute."),null;X.setAttribute(E,G)}for(let E in H){let G=H[E][0].length;if(G===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[E]=[];for(let N=0;N<G;++N){let F=[];for(let M=0;M<H[E].length;++M)F.push(H[E][M][N]);let q=A$(F);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+E+" morphAttribute."),null;X.morphAttributes[E].push(q)}}return X}function A$(J){let Q,W,$,Z=-1,K=0;for(let U=0;U<J.length;++U){let E=J[U];if(Q===void 0)Q=E.array.constructor;if(Q!==E.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(W===void 0)W=E.itemSize;if(W!==E.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=E.normalized;if($!==E.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=E.gpuType;if(Z!==E.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=E.count*W}let H=new Q(K),Y=new u6(H,W,$),X=0;for(let U=0;U<J.length;++U){let E=J[U];if(E.isInterleavedBufferAttribute){let G=X/W;for(let N=0,F=E.count;N<F;N++)for(let q=0;q<W;q++){let M=E.getComponent(N,q);Y.setComponent(N+G,q,M)}}else H.set(E.array,X);X+=E.count*W}if(Z!==void 0)Y.gpuType=Z;return Y}function JJ(J,Q){if(Q===G4)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===Z8||Q===d8){let W=J.getIndex();if(W===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),W=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let $=W.count-2,Z=[];if(Q===Z8)for(let K=1;K<=$;K++)Z.push(W.getX(0)),Z.push(W.getX(K)),Z.push(W.getX(K+1));else for(let K=0;K<$;K++)if(K%2===0)Z.push(W.getX(K)),Z.push(W.getX(K+1)),Z.push(W.getX(K+2));else Z.push(W.getX(K+2)),Z.push(W.getX(K+1)),Z.push(W.getX(K));if(Z.length/3!==$)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}var D8=Math.PI,S$=2*D8,q6=(J,Q=0,W=0,$=0)=>{let Z=new K5;return Z.position.set(Q,W,$),J?.add(Z),Z};function t5(J,Q,W){let $=document.createElement("canvas");$.width=J,$.height=Q,W($.getContext("2d"),J,Q);let Z=new E8($);return Z.colorSpace=I5,Z.anisotropy=4,Z}var T$=68573,p0=()=>(T$=T$*16807%2147483647)/2147483647;function QJ(J=!1){return t5(1024,256,(Q,W,$)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,W,$);for(let Z=0;Z<2000;Z++){let K=p0()*W*1.6-0.6*W,H=p0()*$;Q.strokeStyle=p0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+p0()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+p0()*680,H+p0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=p0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(p0()*W,p0()*$,p0()*5,p0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(p0()*W,p0()*$),Q.scale(4,1),Q.rotate(p0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,S$),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function j$(){let J=t5(512,256,(Q,W,$)=>{let Z=Q.createLinearGradient(0,0,0,$);for(let[K,H]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,H);Q.fillStyle=Z,Q.fillRect(0,0,W,$);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(p0()*W,50+p0()*55,2+p0()*26,10+p0()*65)});return J.mapping=J8,J}var e0=(J,Q=0,W=0.62,$=null)=>new o2({color:J,metalness:Q,roughness:W,map:$}),p5=(J)=>new M5({color:J}),n0={gold:e0(16760661,0.72,0.24),brass:e0(11954737,0.68,0.31),rim:e0(16770723,0.67,0.23),iron:e0(2503493,0.54,0.39),black:e0(1054754,0.26,0.56),silver:e0(10928325,0.74,0.29),teal:e0(554870,0.38,0.28),jade:e0(3253911,0.32,0.32),blue:e0(1324104,0.37,0.31),tire:e0(1907750,0.13,0.86),rust:e0(13258800,0.26,0.35),cream:e0(16768419,0.12,0.58),mint:p5(9306078),light:p5(16773047),plank:e0(16777215,0.08,0.56,QJ(!0)),dark:e0(14336186,0.12,0.48,QJ()),deck:e0(10261667,0.2,0.39,QJ()),rope:e0(10054729),wine:e0(5972017,0.16,0.76)},WJ=new Map;function y9(J,Q){if(!WJ.has(J))WJ.set(J,Q());return WJ.get(J)}var X5=(J,Q,W,$=0,Z=0,K=0)=>{let H=new l6(Q,W);return J.add(H),H.position.set($,Z,K),H.castShadow=!W.transparent,H.receiveShadow=!0,H};function V0(J,Q,W,$,Z,K,H,Y,X=0){let U=y9(["b",K,H,Y,X].join(),()=>{let E=X?4:1,G=new i2(K,H,Y,E,E,E);if(!X)return G;X=Math.min(K/2,H/2,Y/2,X);let N=G.attributes.position,F=G.attributes.normal,q=new v,M=new v(K/2-X,H/2-X,Y/2-X),O=M.clone().negate();for(let R=0;R<N.count;R++){q.fromBufferAttribute(N,R);let D=q.clone().clamp(O,M),C=q.sub(D).normalize();D.addScaledVector(C,X),N.setXYZ(R,D.x,D.y,D.z),F.setXYZ(R,C.x,C.y,C.z)}return G});return X5(J,U,Q,W,$,Z)}function Q6(J,Q,W,$,Z,K,H,Y="y",X=K,U=24){let E=X5(J,y9(["c",K,H,X,U].join(),()=>new U2(X,K,H,U)),Q,W,$,Z);if(Y==="z")E.rotation.x=D8/2;if(Y==="x")E.rotation.z=-D8/2;return E}function v5(J,Q,W,$,Z,K,H,Y="z",X=S$){let U=X5(J,y9(["t",K,H,X].join(),()=>new t8(K,H,K>0.6?8:6,K>4?84:K>1?48:K>0.35?24:16,X)),Q,W,$,Z);if(Y==="x")U.rotation.y=D8/2;if(Y==="y")U.rotation.x=D8/2;return U}function P7(J,Q,W,$,Z,K=10){let H=new v(...W),Y=new v(...$),X=Y.distanceTo(H),U=H.clone().lerp(Y,0.5),E=Q6(J,Q,U.x,U.y,U.z,Z,X,"y",Z,K);return E.quaternion.setFromUnitVectors(new v(0,1,0),Y.sub(H).normalize()),E}function y5(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),W=new Map,$=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=W.get(Z.material)||[],H=Z.geometry.clone();if(!H.index)H.setIndex(Array.from({length:H.attributes.position.count},(Y,X)=>X));H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),W.set(Z.material,K),$.push(Z)});for(let Z of $)Z.removeFromParent();for(let[Z,K]of W){let H=w$(K);for(let X of K)X.dispose();let Y=X5(J,H,Z);Y.userData.baked=!0}return J}var v$=t5(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[W,$]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop(W,"rgba(255,255,255,"+$+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function v2(J,Q,W,$,Z,K=16752951,H=0.55){let Y=new Y9(new s8({map:v$,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:A2}));return Y.position.set(Q,W,$),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var PE=new M5({map:v$,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function $J(J,Q,W,$,Z,K){let H=X5(J,y9("shade",()=>new T5(1,1)),PE,Q,W,$);return H.scale.set(Z,K,1),H.rotation.x=-D8/2,H}var IE=()=>new v,ZJ=()=>new t0,h6=(J)=>J.getWorldPosition(IE());function q2(J,Q,W,$=1){let Z=h6(J),K=h6(Q).sub(Z).normalize(),H=W.clone().sub(Z).normalize(),Y=ZJ().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(ZJ())).premultiply(J.parent.getWorldQuaternion(ZJ()).invert());J.quaternion.slerp(Y,$),J.updateWorldMatrix(!1,!0)}function O2(J,Q,W,$,Z,K=1){let H=h6(J),Y=h6(Q),X=h6(W),U=H.distanceTo(Y),E=Y.distanceTo(X),G=$.clone().sub(H),N=Y2.clamp(G.length(),Math.abs(U-E)+0.0001,U+E-0.0001);G.normalize();let F=Z.clone().addScaledVector(G,-Z.dot(G)).normalize(),q=(U*U+N*N-E*E)/(2*N),M=Math.sqrt(Math.max(0,U*U-q*q)),O=H.clone().addScaledVector(G,q).addScaledVector(F,M);return q2(J,Q,O,K),q2(Q,W,$,K),h6(W).distanceTo($)}function y$(J,Q){let W=J.clone().normalize(),$=W.clone().cross(Q).normalize();return new t0().setFromRotationMatrix(new T0().makeBasis(W,$.clone().cross(W),$))}function KJ(J,Q,W,$,Z=1){let K=J["hand_"+Q],H=y$(h6(J["middle_01_"+Q]).sub(h6(K)),h6(J["index_01_"+Q]).sub(h6(J["pinky_01_"+Q]))),Y=y$(W,$).multiply(H.invert()).multiply(K.getWorldQuaternion(new t0)).premultiply(K.parent.getWorldQuaternion(new t0).invert());K.quaternion.slerp(Y,Z),K.updateWorldMatrix(!1,!0)}function h9(J,Q,W,$=1){let Z=new v(0,Q==="r"?1:-1,0).cross(W);KJ(J,Q,W,Z,$)}function h$(J,Q){let W=q6(J),$=Q.bones;Q.root.updateMatrixWorld(!0);let Z=h6($.hand_l),K=h6($.middle_01_l).sub(Z).normalize(),H=h6($.index_01_l).sub(h6($.pinky_01_l)).normalize(),Y=H.clone().cross(K).normalize();H.crossVectors(K,Y).normalize();let X;if(Q.model.traverse((V)=>{if(V.isSkinnedMesh&&V.material.name==="Eira cinema skin")X=V}),!X)throw Error("No hand mesh");let U=X.geometry,E=U.attributes.position,G=[],N=[],F=new Map,q=F6(),M=(V)=>{if(F.has(V))return F.get(V);q.fromBufferAttribute(E,V),X.applyBoneTransform(V,q).applyMatrix4(X.matrixWorld).sub(Z);let _=-q.dot(K),I=q.dot(Y),L=-q.dot(H);if(_>0.013||Math.abs(_)>0.245||Math.abs(L)>0.17||Math.abs(I)>0.15)return-1;return F.set(V,N.length/3),N.push(_,I,L),N.length/3-1};for(let V=0;V<U.index.count;V+=3){let _=[0,1,2].map((I)=>M(U.index.getX(V+I)));if(!_.includes(-1))G.push(..._)}if(!G.length)throw Error("Empty listener hand");let O=new C6;O.setAttribute("position",new B6(N,3)),O.setIndex(G),O.computeVertexNormals();let R=e0(14984062,0.01,0.75);R.side=e6,X5(W,O,R);let D=e0(1976377,0.06,0.65);Q6(W,R,0.023,0,0,0.032,0.12,"x",0.047).scale.z=1.2,Q6(W,D,0.22,0,0,0.054,0.36,"x",0.085);for(let V=0;V<7;V++)v5(W,D,0.051+V*0.006,0,0,0.053,0.0031,"x");W.scale.setScalar(1.22);let C=v2(J,-0.51,8.38,-198.66,0.47,16761976,0.12);return W.visible=C.visible=!1,(V)=>{let _=V.time-V.music.end;if(W.visible=C.visible=V.seated&&_>-0.24,!W.visible)return;let I=N6(-0.24,1.51,_);W.position.set(H5(-0.045,-0.256,I),8.395999999999999+0.022*(1-I)+0.006*Y6(47*_)*Math.exp(-Math.max(_,0)*0.44),-198.55-0.123*I),W.rotation.z=0.14-0.069*I,W.rotation.y=-0.194,C.material.opacity=0.3*I*Math.exp(-Math.max(0,_)*0.45)}}function f$(J,Q){let{e:W,player:$}=Q,Z=Q.time-Q.music.end,K=W.help,H=Q.seated&&W.i===m6;if(!K&&!H)return;let Y=K?J.reach.weight:N6(-1.65,-0.53,Z)*N6(6.4,4.35,Z);if(Y<=0)return;let X=J.bones;J.root.updateWorldMatrix(!0,!0);let U=X.spine_01,E=U.parent.getWorldQuaternion(new t0),G=new t0().setFromAxisAngle(F6(0,0,1),Y*(K?-0.73*$.bank:H5(-1.03,-0.52,N6(0.72,1.14,Z)))),N=E.clone().invert().multiply(G).multiply(E);U.quaternion.premultiply(N),U.updateWorldMatrix(!1,!0);let F=K&&$.bank*$.dir>0?"l":"r",q=X["hand_"+F],M=W.mode==="sit",O=K?F6(5.47*$.bank,W.y+0.12,-W.d+0.24*$.dir):F6(-0.595,W.y+0.057,-198.67+0.092*(1-N6(0.62,1.14,Z)));if(K){O2(X["upperarm_"+F],X["lowerarm_"+F],q,O,F6(-$.bank*0.25,-0.5,-$.dir),Y),q2(q,X["middle_01_"+F],h6(q).add(F6(0.072*$.bank,-0.069,0.08*$.dir)),Y);return}let R=h6(q),D=h6(X.middle_01_r).sub(R).normalize(),C=R.lerp(O,Y);C.y+=0.125*Y6(X6*Y);let V=F6(-0.43,-1,-0.28).applyQuaternion(J.root.quaternion).lerp(F6(0.2,-0.33,1),Y);O2(X.upperarm_r,X.lowerarm_r,q,C,V,1),D.lerp(F6(1,-0.123,-0.028).normalize(),Y),h9(X,"r",D,M?1:Y)}function AE(J){return t5(512,688,(Q,W,$)=>{Q.fillStyle="#ffefc9",Q.fillRect(0,0,W,$),Q.fillStyle=Q.strokeStyle="#37202a",Q.textAlign="center",Q.font="36px serif",Q.fillText("PEER GYNT",256,60),Q.font="italic 19px serif",Q.fillText("Edvard Grieg     •     Op. 46, IV",256,92);for(let Z=0;Z<6;Z++){let K=151+Z*88;for(let H=0;H<5;H++)Q.fillRect(32,K+H*8,448,1.3);for(let H=0;H<=2;H++)Q.fillRect(32+H*224,K,2,33);for(let H of P6){let Y=H.q-J-Z*8;if(Y<0||Y>=8)continue;let X=42+Y*56,U=K+38-(H.notes.at(-1).key-35)*2.34;Q.beginPath(),Q.ellipse(X,U,6.6,4.7,-0.32,0,X6*2),Q.fill(),Q.fillRect(X+5,U-26,1.8,26)}}})}function wE(J,Q,W,$){let Z=W==="l"?1:-1,K=Q["hand_"+W],H=J.localToWorld(F6(Z*0.272,-0.128,0.006)),Y=J.getWorldQuaternion(new t0),X=F6(Z*0.43,-0.63,1).applyQuaternion(Y);O2(Q["upperarm_"+W],Q["lowerarm_"+W],K,H,X,$),KJ(Q,W,F6(-Z*0.49,0.88,0.133).applyQuaternion(Y),F6(Z*0.88,0.49,-0.13).applyQuaternion(Y),$);let U=(E)=>Q["thumb_0"+E+"_"+W];q2(U(1),U(2),J.localToWorld(F6(Z*0.304,-0.06,-0.024)),$),q2(U(2),U(3),J.localToWorld(F6(Z*0.298,-0.039,-0.085)),$),q2(U(3),Q["thumb_04_leaf_"+W],J.localToWorld(F6(Z*0.258,-0.02,-0.088)),$)}function x$(J,Q){let W=q6(Q.root);W.name="Score";let $=e0(6754601,0.1,0.45);for(let Z of[-1,1]){let K=q6(W);K.rotation.y=Z*0.145,V0(K,$,Z*0.142,0,0.009,0.286,0.381,0.017,0.007),V0(K,n0.cream,Z*0.142,0,-0.013,0.27,0.363,0.024,0.004);let H=X5(K,new T5(0.264,0.357),e0(14009508,0,0.85,AE(Z===1?4:52)),Z*0.142,0,-0.026);H.rotation.y=X6;for(let Y of[-1,1])V0(K,n0.gold,Z*0.143,Y*0.162,0.019,0.24,0.004,0.002),V0(K,n0.gold,Z*0.143+Y*0.118,0,0.019,0.004,0.325,0.002);for(let Y=-2;Y<=2;Y++)V0(K,n0.rim,Z*0.143+Y*0.016,0,0.02,0.006,0.117-0.022*Math.abs(Y),0.002)}return V0(W,n0.brass,0,0,0.019,0.026,0.384,0.023,0.005),(Z,K=!1)=>{let H=K?1:1-N6(2,2.88,Z);if(W.visible=H>0,!W.visible)return;let Y=Q.bones;W.position.set(0,1.235+Y6(Z*2)*0.007-0.2*(1-H),0.462),W.rotation.x=1.497,W.scale.setScalar(Math.min(1,H*1.6)),Q.root.updateWorldMatrix(!0,!0);for(let X of["l","r"])wE(W,Y,X,H)}}class HJ{constructor(J){this.r=J,this.buffer=new O5(1,1,{type:J.extensions.has("EXT_color_buffer_float")?b5:P5,samples:2,minFilter:I3,generateMipmaps:!0,depthTexture:new X2(1,1)}),this.scene=new K8,this.eye=new J7(-1,1,1,-1,0,2),this.eye.position.z=1,this.u={frame:{value:this.buffer.texture},dep:{value:this.buffer.depthTexture},lens:{value:new T0},world:{value:new T0},title:{value:0},night:{value:0},end:{value:0},fade:{value:1}};let Q=new V5({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 q;
      void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D frame,dep;
      uniform mat4 world,lens;
      uniform float title,night,end,fade;
      varying vec2 q;
      void main(){
        float z=texture2D(dep,q).r;
        vec4 v=lens*vec4(q*2.-1.,z*2.-1.,1.);
        float d=-v.z/v.w;
        vec3 p=(world*vec4(v.xyz/v.w,1.)).xyz;
        float bg=smoothstep(50.,110.,d);
        float blur=mix(smoothstep(14.,55.,d)*1.6,smoothstep(3.2,15.,d)*2.75,title);
        blur+=bg*2.7;
        vec3 base=textureLod(frame,q,blur).rgb;
        if(blur>.1&&bg<.6){
          vec3 b=vec3(0.);
          for(int i=0;i<6;i++){
            float a=float(i)*2.399;
            b+=textureLod(frame,q+.00085*blur*vec2(cos(a),sin(a)),blur*.81).rgb;
          }
          base=mix(base,b/6.,smoothstep(.1,2.1,blur));
        }
        if(bg>.1){
          vec3 b=vec3(0.);
          for(int i=0;i<12;i++){
            float a=float(i)*2.4;
            b+=textureLod(frame,q+.0028*sqrt(float(i))*vec2(cos(a),sin(a)),2.8).rgb;
          }
          base=mix(base,b*.064+base*.23,bg);
        }
        // Pools of stage light through the cracks between lid and frame.
        float band=p.z-.43*p.y-.55*p.x;
        float stripe=sin(.53*band+.63*sin(band*.16))*.5+.5;
        float shaft=pow(stripe,5.)+.35*pow(stripe,26.);
        float near=smoothstep(.22,3.,d);
        float pool=smoothstep(-6.,7.,p.y+sin(p.z*.27)*2.);
        vec3 dark=mix(vec3(.30,.34,.48),vec3(.11,.24,.49),night);
        vec3 sun=vec3(1.11,.75,.32)*(1.-night*.5);
        vec3 veil=mix(vec3(.044,.018,.024),vec3(.008,.025,.049),night);
        float air=1.-exp(-d*.034);
        vec3 light=mix(dark,vec3(.44,.39,.45),pool);
        light+=shaft*sun;
        light=mix(vec3(.86,.81,.82),light,near*(1.-bg)*(1.-end*.62));
        vec3 col=base*light;
        vec3 bloom=max(vec3(0.),textureLod(frame,q,3.8).rgb-.44)*.17+
                   max(vec3(0.),textureLod(frame,q,5.6).rgb-.21)*.22;
        col+=bloom*vec3(1.,.79,.65);
        col+=air*(veil+sun*shaft*.066)*(1.-bg);
        col=mix(col,col*vec3(.46,.45,.54)+vec3(.009,.009,.021),bg);
        col*=1.24;
        col=clamp((col*(1.9*col+.063))/(col*(1.72*col+.65)+.097),0.,1.);
        col+=vec3(.006,.007,.015)*(1.-col);
        float edge=dot(q-.5,q-.5);
        col*=1.-edge*.87;
        col=mix(col,vec3(.005,.004,.011),fade*.41);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.021;
      }`});this.scene.add(new l6(new T5(2,2),Q))}draw(J,Q){let W=this.r,$=this.u;this.buffer.setSize(W.domElement.width,W.domElement.height),W.setRenderTarget(this.buffer),W.render(J,Q),$.lens.value.copy(Q.projectionMatrixInverse),$.world.value.copy(Q.matrixWorld),W.setRenderTarget(null),W.render(this.scene,this.eye)}}function b$(J){let Q=new Map,W=new Map,$=J.clone();return g$(J,$,function(Z,K){Q.set(K,Z),W.set(Z,K)}),$.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return W.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),$}function g$(J,Q,W){W(J,Q);for(let $=0;$<J.children.length;$++)g$(J.children[$],Q.children[$],W)}class FJ extends j2{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new s$(Q)}),this.register(function(Q){return new i$(Q)}),this.register(function(Q){return new o$(Q)}),this.register(function(Q){return new ZZ(Q)}),this.register(function(Q){return new KZ(Q)}),this.register(function(Q){return new HZ(Q)}),this.register(function(Q){return new r$(Q)}),this.register(function(Q){return new t$(Q)}),this.register(function(Q){return new e$(Q)}),this.register(function(Q){return new JZ(Q)}),this.register(function(Q){return new n$(Q)}),this.register(function(Q){return new QZ(Q)}),this.register(function(Q){return new a$(Q)}),this.register(function(Q){return new $Z(Q)}),this.register(function(Q){return new WZ(Q)}),this.register(function(Q){return new u$(Q)}),this.register(function(Q){return new EJ(Q,u0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new EJ(Q,u0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new YZ(Q)})}load(J,Q,W,$){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=Q7.extractUrlBase(J);K=Q7.resolveURL(X,this.path)}else K=Q7.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if($)$(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new e8(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},W,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,W,$){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===XZ){try{K[u0.KHR_BINARY_GLTF]=new UZ(J)}catch(E){if($)$(E);return}Z=JSON.parse(K[u0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if($)$(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new qZ(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let E=this.pluginCallbacks[U](X);if(!E.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[E.name]=E,K[E.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let E=Z.extensionsUsed[U],G=Z.extensionsRequired||[];switch(E){case u0.KHR_MATERIALS_UNLIT:K[E]=new c$;break;case u0.KHR_DRACO_MESH_COMPRESSION:K[E]=new EZ(Z,this.dracoLoader);break;case u0.KHR_TEXTURE_TRANSFORM:K[E]=new GZ;break;case u0.KHR_MESH_QUANTIZATION:K[E]=new NZ;break;default:if(G.indexOf(E)>=0&&H[E]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+E+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse(W,$)}parseAsync(J,Q){let W=this;return new Promise(function($,Z){W.parse(J,Q,$,Z)})}}function TE(){let J={};return{get:function(Q){return J[Q]},add:function(Q,W){J[Q]=W},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function I6(J,Q,W){let $=J.json.materials[Q];if($.extensions&&$.extensions[W])return $.extensions[W];return null}var u0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class u${constructor(J){this.parser=J,this.name=u0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,W="light:"+J,$=Q.cache.get(W);if($)return $;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new I0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],A5);let E=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new z7(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new N8(U),X.distance=E;break;case"spot":X=new D9(U),X.distance=E,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),R2(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),$=Promise.resolve(X),Q.cache.add(W,$),$}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,W=this.parser,Z=W.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return W._getNodeRef(Q.cache,H,Y)})}}class c${constructor(){this.name=u0.KHR_MATERIALS_UNLIT}getMaterialType(){return M5}extendParams(J,Q,W){let $=[];J.color=new I0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],A5),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)$.push(W.assignTexture(J,"map",Z.baseColorTexture,I5))}return Promise.all($)}}class n${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();if(W.emissiveStrength!==void 0)Q.emissiveIntensity=W.emissiveStrength;return Promise.resolve()}}class s${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.clearcoatFactor!==void 0)Q.clearcoat=W.clearcoatFactor;if(W.clearcoatTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatMap",W.clearcoatTexture));if(W.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=W.clearcoatRoughnessFactor;if(W.clearcoatRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",W.clearcoatRoughnessTexture));if(W.clearcoatNormalTexture!==void 0){if($.push(this.parser.assignTexture(Q,"clearcoatNormalMap",W.clearcoatNormalTexture)),W.clearcoatNormalTexture.scale!==void 0){let Z=W.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new v0(Z,Z)}}return Promise.all($)}}class i${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.diffuseRoughness=W.diffuseRoughnessFactor!==void 0?W.diffuseRoughnessFactor:0,W.diffuseRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",W.diffuseRoughnessTexture));return Promise.all($)}}class o${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();return Q.dispersion=W.dispersion!==void 0?W.dispersion:0,Promise.resolve()}}class a${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.iridescenceFactor!==void 0)Q.iridescence=W.iridescenceFactor;if(W.iridescenceTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceMap",W.iridescenceTexture));if(W.iridescenceIor!==void 0)Q.iridescenceIOR=W.iridescenceIor;if(W.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=W.iridescenceThicknessMinimum;if(W.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=W.iridescenceThicknessMaximum;if(W.iridescenceThicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",W.iridescenceThicknessTexture));return Promise.all($)}}class r${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_SHEEN}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.sheenColor=new I0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,W.sheenColorFactor!==void 0){let Z=W.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],A5)}if(W.sheenRoughnessFactor!==void 0)Q.sheenRoughness=W.sheenRoughnessFactor;if(W.sheenColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenColorMap",W.sheenColorTexture,I5));if(W.sheenRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenRoughnessMap",W.sheenRoughnessTexture));return Promise.all($)}}class t${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.transmissionFactor!==void 0)Q.transmission=W.transmissionFactor;if(W.transmissionTexture!==void 0)$.push(this.parser.assignTexture(Q,"transmissionMap",W.transmissionTexture));return Promise.all($)}}class e${constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_VOLUME}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.thickness=W.thicknessFactor!==void 0?W.thicknessFactor:0,W.thicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"thicknessMap",W.thicknessTexture));Q.attenuationDistance=W.attenuationDistance||1/0;let Z=W.attenuationColor||[1,1,1];return Q.attenuationColor=new I0().setRGB(Z[0],Z[1],Z[2],A5),Promise.all($)}}class JZ{constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_IOR}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();if(Q.ior=W.ior!==void 0?W.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class QZ{constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.specularIntensity=W.specularFactor!==void 0?W.specularFactor:1,W.specularTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularIntensityMap",W.specularTexture));let Z=W.specularColorFactor||[1,1,1];if(Q.specularColor=new I0().setRGB(Z[0],Z[1],Z[2],A5),W.specularColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularColorMap",W.specularColorTexture,I5));return Promise.all($)}}class WZ{constructor(J){this.parser=J,this.name=u0.EXT_MATERIALS_BUMP}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.bumpScale=W.bumpFactor!==void 0?W.bumpFactor:1,W.bumpTexture!==void 0)$.push(this.parser.assignTexture(Q,"bumpMap",W.bumpTexture));return Promise.all($)}}class $Z{constructor(J){this.parser=J,this.name=u0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return I6(this.parser,J,this.name)!==null?D5:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.anisotropyStrength!==void 0)Q.anisotropy=W.anisotropyStrength;if(W.anisotropyRotation!==void 0)Q.anisotropyRotation=W.anisotropyRotation;if(W.anisotropyTexture!==void 0)$.push(this.parser.assignTexture(Q,"anisotropyMap",W.anisotropyTexture));return Promise.all($)}}class ZZ{constructor(J){this.parser=J,this.name=u0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,W=Q.json,$=W.textures[J];if(!$.extensions||!$.extensions[this.name])return null;let Z=$.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if(W.extensionsRequired&&W.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class KZ{constructor(J){this.parser=J,this.name=u0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class HZ{constructor(J){this.parser=J,this.name=u0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class EJ{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,W=Q.bufferViews[J];if(W.extensions&&W.extensions[this.name]){let $=W.extensions[this.name],Z=this.parser.getDependency("buffer",$.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=$.byteOffset||0,X=$.byteLength||0,U=$.count,E=$.byteStride,G=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,E,G,$.mode,$.filter).then(function(N){return N.buffer});else return K.ready.then(function(){let N=new ArrayBuffer(U*E);return K.decodeGltfBuffer(new Uint8Array(N),U,E,G,$.mode,$.filter),N})})}else return null}}class YZ{constructor(J){this.name=u0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,W=Q.nodes[J];if(!W.extensions||!W.extensions[this.name]||W.mesh===void 0)return null;let $=Q.meshes[W.mesh];for(let X of $.primitives)if(X.mode!==l5.TRIANGLES&&X.mode!==l5.TRIANGLE_STRIP&&X.mode!==l5.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=W.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),E=U.isGroup?U.children:[U],G=X[0].count,N=[];for(let F of E){let q=new T0,M=new v,O=new t0,R=new v(1,1,1),D=new X8(F.geometry,F.material,G);for(let V=0;V<G;V++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,V);if(Y.ROTATION)O.fromBufferAttribute(Y.ROTATION,V);if(Y.SCALE)R.fromBufferAttribute(Y.SCALE,V);D.setMatrixAt(V,q.compose(M,O,R))}let C=null;for(let V in Y)if(V==="_COLOR_0"){let _=Y[V];D.instanceColor=new u2(_.array,_.itemSize,_.normalized)}else if(V!=="TRANSLATION"&&V!=="ROTATION"&&V!=="SCALE"){if(C===null){let I=D.geometry;C=new C6,C.name=I.name;for(let L in I.attributes)C.setAttribute(L,I.attributes[L]);for(let L in I.morphAttributes)C.morphAttributes[L]=I.morphAttributes[L];if(I.index!==null)C.setIndex(I.index);C.morphTargetsRelative=I.morphTargetsRelative;for(let L of I.groups)C.addGroup(L.start,L.count,L.materialIndex);if(I.boundingBox!==null)C.boundingBox=I.boundingBox.clone();if(I.boundingSphere!==null)C.boundingSphere=I.boundingSphere.clone();C.drawRange.start=I.drawRange.start,C.drawRange.count=I.drawRange.count,C.userData=Object.assign({},I.userData),D.geometry=C}let _=Y[V];C.setAttribute(V,new u2(_.array,_.itemSize,_.normalized))}R6.prototype.copy.call(D,F),this.parser.assignFinalMaterial(D),N.push(D)}if(U.isGroup)return U.clear(),U.add(...N),U;return N[0]})}}var XZ="glTF",G1=12,p$={JSON:1313821514,BIN:5130562};class UZ{constructor(J){this.name=u0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,G1),W=new TextDecoder;if(this.header={magic:W.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==XZ)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let $=this.header.length-G1,Z=new DataView(J,G1),K=0;while(K<$){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===p$.JSON){let X=new Uint8Array(J,G1+K,H);this.content=W.decode(X)}else if(Y===p$.BIN){let X=G1+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class EZ{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=u0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let W=this.json,$=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let E=GJ[U]||U.toLowerCase();H[E]=K[U]}for(let U in J.attributes){let E=GJ[U]||U.toLowerCase();if(K[U]!==void 0){let G=W.accessors[J.attributes[U]],N=B8[G.componentType];X[E]=N.name,Y[E]=G.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(E,G){$.decodeDracoFile(U,function(N){for(let F in N.attributes){let q=N.attributes[F],M=Y[F];if(M!==void 0)q.normalized=M}E(N)},H,X,A5,G)})})}}class GZ{constructor(){this.name=u0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let W=Math.cos(J.rotation),$=Math.sin(J.rotation);J.matrix.set(J.repeat.x*W,J.repeat.y*$,J.offset.x,-J.repeat.x*$,J.repeat.y*W,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class NZ{constructor(){this.name=u0.KHR_MESH_QUANTIZATION}}class qJ extends S2{constructor(J,Q,W,$){super(J,Q,W,$)}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$*3+$;for(let K=0;K!==$;K++)Q[K]=W[Z+K];return Q}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=$-Q,E=(W-Q)/U,G=E*E,N=G*E,F=J*X,q=F-X,M=-2*N+3*G,O=N-G,R=1-M,D=O-G+E;for(let C=0;C!==H;C++){let V=K[q+C+H],_=K[q+C+Y]*U,I=K[F+C+H],L=K[F+C]*U;Z[C]=R*V+D*_+M*I+O*L}return Z}}var SE=new t0;class FZ extends qJ{interpolate_(J,Q,W,$){let Z=super.interpolate_(J,Q,W,$);return SE.fromArray(Z).normalize().toArray(Z),Z}}var l5={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},B8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l$={9728:i5,9729:J5,9984:i1,9985:W8,9986:R7,9987:o5},m$={33071:Q8,33648:s1,10497:Z2},YJ={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},GJ={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},W7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jE={CUBICSPLINE:void 0,LINEAR:Q9,STEP:E4},XJ={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vE(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new o2({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:c2});return J.DefaultMaterial}function I7(J,Q,W){for(let $ in W.extensions)if(J[$]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[$]=W.extensions[$]}function R2(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function yE(J,Q,W){let $=!1,Z=!1,K=!1;for(let U=0,E=Q.length;U<E;U++){let G=Q[U];if(G.POSITION!==void 0)$=!0;if(G.NORMAL!==void 0)Z=!0;if(G.COLOR_0!==void 0)K=!0;if($&&Z&&K)break}if(!$&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,E=Q.length;U<E;U++){let G=Q[U];if($){let N=G.POSITION!==void 0?W.getDependency("accessor",G.POSITION):J.attributes.position;H.push(N)}if(Z){let N=G.NORMAL!==void 0?W.getDependency("accessor",G.NORMAL):J.attributes.normal;Y.push(N)}if(K){let N=G.COLOR_0!==void 0?W.getDependency("accessor",G.COLOR_0):J.attributes.color;X.push(N)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let E=U[0],G=U[1],N=U[2];if($)J.morphAttributes.position=E;if(Z)J.morphAttributes.normal=G;if(K)J.morphAttributes.color=N;return J.morphTargetsRelative=!0,J})}function hE(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let W=0,$=Q.weights.length;W<$;W++)J.morphTargetInfluences[W]=Q.weights[W];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let W=Q.extras.targetNames;if(J.morphTargetInfluences.length===W.length){J.morphTargetDictionary={};for(let $=0,Z=W.length;$<Z;$++)J.morphTargetDictionary[W[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fE(J){let Q,W=J.extensions&&J.extensions[u0.KHR_DRACO_MESH_COMPRESSION];if(W)Q="draco:"+W.bufferView+":"+W.indices+":"+UJ(W.attributes);else Q=J.indices+":"+UJ(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let $=0,Z=J.targets.length;$<Z;$++)Q+=":"+UJ(J.targets[$]);return Q}function UJ(J){let Q="",W=Object.keys(J).sort();for(let $=0,Z=W.length;$<Z;$++)Q+=W[$]+":"+J[W[$]]+";";return Q}function NJ(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xE(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var bE=new T0;class qZ{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new TE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let W=!1,$=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;W=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);$=W&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||W&&$<17||Z&&K<98)this.textureLoader=new L9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new B9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new e8(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let W=this,$=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([W.getDependencies("scene"),W.getDependencies("animation"),W.getDependencies("camera")])}).then(function(K){let H={scene:K[0][$.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:$.asset,parser:W,userData:{}};return I7(Z,H,$),R2(H,$),Promise.all(W._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],W=this.json.meshes||[];for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let $=0,Z=J.length;$<Z;$++){let K=J[$];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)W[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,W){if(J.refs[Q]<=1)return W;let $=W.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z(W,$),$.name+="_instance_"+J.uses[Q]++,$}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let W=0;W<Q.length;W++){let $=J(Q[W]);if($)return $}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let W=[];for(let $=0;$<Q.length;$++){let Z=J(Q[$]);if(Z)W.push(Z)}return W}getDependency(J,Q){let W=J+":"+Q,$=this.cache.get(W);if(!$){switch(J){case"scene":$=this.loadScene(Q);break;case"node":$=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":$=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":$=this.loadAccessor(Q);break;case"bufferView":$=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":$=this.loadBuffer(Q);break;case"material":$=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":$=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":$=this.loadSkin(Q);break;case"animation":$=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":$=this.loadCamera(Q);break;default:if($=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!$)throw Error("Unknown type: "+J);break}this.cache.add(W,$)}return $}getDependencies(J){let Q=this.cache.get(J);if(!Q){let W=this,$=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all($.map(function(Z,K){return W.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],W=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[u0.KHR_BINARY_GLTF].body);let $=this.options;return new Promise(function(Z,K){W.load(Q7.resolveURL(Q.uri,$.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function(W){let $=Q.byteLength||0,Z=Q.byteOffset||0;return W.slice(Z,Z+$)})}loadAccessor(J){let Q=this,W=this.json,$=this.json.accessors[J];if($.bufferView===void 0&&$.sparse===void 0){let K=YJ[$.type],H=B8[$.componentType],Y=$.normalized===!0,X=new H($.count*K);return Promise.resolve(new u6(X,K,Y))}let Z=[];if($.bufferView!==void 0)Z.push(this.getDependency("bufferView",$.bufferView));else Z.push(null);if($.sparse!==void 0)Z.push(this.getDependency("bufferView",$.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",$.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=YJ[$.type],X=B8[$.componentType],U=X.BYTES_PER_ELEMENT,E=U*Y,G=$.byteOffset||0,N=$.bufferView!==void 0?W.bufferViews[$.bufferView].byteStride:void 0,F=$.normalized===!0,q,M;if(N&&N!==E){let O=Math.floor(G/N),R="InterleavedBuffer:"+$.bufferView+":"+$.componentType+":"+O+":"+$.count,D=Q.cache.get(R);if(!D)q=new X(H,O*N,$.count*N/U),D=new H8(q,N/U),Q.cache.add(R,D);M=new d2(D,Y,G%N/U,F)}else{if(H===null)q=new X($.count*Y);else q=new X(H,G,$.count*Y);M=new u6(q,Y,F)}if($.sparse!==void 0){let O=YJ.SCALAR,R=B8[$.sparse.indices.componentType],D=$.sparse.indices.byteOffset||0,C=$.sparse.values.byteOffset||0,V=new R(K[1],D,$.sparse.count*O),_=new X(K[2],C,$.sparse.count*Y);if(H!==null)M=new u6(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let I=0,L=V.length;I<L;I++){let z=V[I];if(M.setX(z,_[I*Y]),Y>=2)M.setY(z,_[I*Y+1]);if(Y>=3)M.setZ(z,_[I*Y+2]);if(Y>=4)M.setW(z,_[I*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=F}return M})}loadTexture(J){let Q=this.json,W=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=W.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,W){let $=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,W).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let G=(Z.samplers||{})[K.sampler]||{};return U.magFilter=l$[G.magFilter]||J5,U.minFilter=l$[G.minFilter]||o5,U.wrapS=m$[G.wrapS]||Z2,U.wrapT=m$[G.wrapT]||Z2,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==i5&&U.minFilter!==J5,$.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let W=this,$=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((G)=>G.clone());let K=$.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=W.getDependency("bufferView",K.bufferView).then(function(G){return new Promise(function(N,F){Q.parse(G,N,F)})});else{if(K.bufferView!==void 0)Y=W.getDependency("bufferView",K.bufferView).then(function(G){X=!0;let N=new Blob([G],{type:K.mimeType});return Y=H.createObjectURL(N),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(G){return new Promise(function(N,F){let q=N;if(Q.isImageBitmapLoader===!0)q=function(M){let O=new z6(M);O.needsUpdate=!0,N(O)};Q.load(Q7.resolveURL(G,Z.path),q,void 0,F)})})}let E=U.then(function(G){if(X===!0)H.revokeObjectURL(Y);return R2(G,K),G.userData.mimeType=K.mimeType||xE(K.uri),G}).catch(function(G){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),G});return this.sourceCache[J]=E,E}assignTexture(J,Q,W,$){let Z=this;return this.getDependency("texture",W.index).then(function(K){if(!K)return null;if(W.texCoord!==void 0&&W.texCoord>0)K=K.clone(),K.channel=W.texCoord;if(Z.extensions[u0.KHR_TEXTURE_TRANSFORM]){let H=W.extensions!==void 0?W.extensions[u0.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[u0.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if($!==void 0)K.colorSpace=$;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:W}=J,$=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new D7,L5.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);W=Y}else if(J.isLine){let H="LineBasicMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new r8,L5.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,this.cache.add(H,Y);W=Y}if($||Z||K){let H="ClonedMaterial:"+W.uuid+":";if($)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=W.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if($){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get(W))}W=Y}J.material=W}getMaterialType(){return o2}loadMaterial(J){let Q=this,W=this.json,$=this.extensions,Z=W.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[u0.KHR_MATERIALS_UNLIT]){let E=$[u0.KHR_MATERIALS_UNLIT];K=E.getMaterialType(),X.push(E.extendParams(H,Z,Q))}else{let E=Z.pbrMetallicRoughness||{};if(H.color=new I0(1,1,1),H.opacity=1,Array.isArray(E.baseColorFactor)){let G=E.baseColorFactor;H.color.setRGB(G[0],G[1],G[2],A5),H.opacity=G[3]}if(E.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",E.baseColorTexture,I5));if(H.metalness=E.metallicFactor!==void 0?E.metallicFactor:1,H.roughness=E.roughnessFactor!==void 0?E.roughnessFactor:1,E.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",E.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",E.metallicRoughnessTexture));K=this._invokeOne(function(G){return G.getMaterialType&&G.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(G){return G.extendMaterialParams&&G.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=e6;let U=Z.alphaMode||XJ.OPAQUE;if(U===XJ.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===XJ.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==M5){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new v0(1,1),Z.normalTexture.scale!==void 0){let E=Z.normalTexture.scale;H.normalScale.set(E,E)}}if(Z.occlusionTexture!==void 0&&K!==M5){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==M5){let E=Z.emissiveFactor;H.emissive=new I0().setRGB(E[0],E[1],E[2],A5)}if(Z.emissiveTexture!==void 0&&K!==M5)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,I5));return Promise.all(X).then(function(){let E=new K(H);if(Z.name)E.name=Z.name;if(R2(E,Z),Q.associations.set(E,{materials:J}),Z.extensions)I7($,E,Z);return E})}createUniqueName(J){let Q=J6.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,W=this.extensions,$=this.primitiveCache;function Z(H){return W[u0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return d$(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=fE(X),E=$[U];if(E)K.push(E.promise);else{let G;if(X.extensions&&X.extensions[u0.KHR_DRACO_MESH_COMPRESSION])G=Z(X);else G=d$(new C6,X,Q);if(X.mode===l5.TRIANGLE_STRIP)G=G.then((N)=>JJ(N,d8));else if(X.mode===l5.TRIANGLE_FAN)G=G.then((N)=>JJ(N,Z8));$[U]={primitive:X,promise:G},K.push(G)}}return Promise.all(K)}loadMesh(J){let Q=this,W=this.json,$=this.extensions,Z=W.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?vE(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],E=[];for(let N=0,F=U.length;N<F;N++){let q=U[N],M=K[N],O,R=X[N];if(M.mode===l5.TRIANGLES||M.mode===l5.TRIANGLE_STRIP||M.mode===l5.TRIANGLE_FAN||M.mode===void 0){let D=Z.isSkinnedMesh===!0,C=q.hasAttribute("skinIndex")&&q.hasAttribute("skinWeight");if(D&&C===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(O=D&&C?new X9(q,R):new l6(q,R),O.isSkinnedMesh===!0)O.normalizeSkinWeights()}else if(M.mode===l5.LINES)O=new E9(q,R);else if(M.mode===l5.LINE_STRIP)O=new U8(q,R);else if(M.mode===l5.LINE_LOOP)O=new G9(q,R);else if(M.mode===l5.POINTS)O=new B7(q,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(O.geometry.morphAttributes).length>0)hE(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),R2(O,Z),M.extensions)I7($,O,M);Q.assignFinalMaterial(O),E.push(O)}for(let N=0,F=E.length;N<F;N++)Q.associations.set(E[N],{meshes:J,primitives:N});if(E.length===1){if(Z.extensions)I7($,E[0],Z);return E[0]}let G=new K5;if(Z.extensions)I7($,G,Z);Q.associations.set(G,{meshes:J});for(let N=0,F=E.length;N<F;N++)G.add(E[N]);return G})}loadCamera(J){let Q,W=this.json.cameras[J],$=W[W.type];if(!$){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(W.type==="perspective")Q=new p6(Y2.radToDeg($.yfov),$.aspectRatio||1,$.znear||1,$.zfar||2000000);else if(W.type==="orthographic")Q=new J7(-$.xmag,$.xmag,$.ymag,-$.ymag,$.znear,$.zfar);if(W.name)Q.name=this.createUniqueName(W.name);return R2(Q,W),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],W=[];for(let $=0,Z=Q.joints.length;$<Z;$++)W.push(this._loadNodeShallow(Q.joints[$]));if(Q.inverseBindMatrices!==void 0)W.push(this.getDependency("accessor",Q.inverseBindMatrices));else W.push(null);return Promise.all(W).then(function($){let Z=$.pop(),K=$,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let E=K[X];if(E){H.push(E);let G=new T0;if(Z!==null)G.fromArray(Z.array,X*16);Y.push(G)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new a8(H,Y)})}loadAnimation(J){let Q=this.json,W=this,$=Q.animations[J],Z=$.name?$.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let E=0,G=$.channels.length;E<G;E++){let N=$.channels[E],F=$.samplers[N.sampler],q=N.target,M=q.node,O=$.parameters!==void 0?$.parameters[F.input]:F.input,R=$.parameters!==void 0?$.parameters[F.output]:F.output;if(q.node===void 0)continue;K.push(this.getDependency("node",M)),H.push(this.getDependency("accessor",O)),Y.push(this.getDependency("accessor",R)),X.push(F),U.push(q)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(E){let G=E[0],N=E[1],F=E[2],q=E[3],M=E[4],O=[];for(let D=0,C=G.length;D<C;D++){let V=G[D],_=N[D],I=F[D],L=q[D],z=M[D];if(V===void 0)continue;if(V.updateMatrix)V.updateMatrix();let T=W._createAnimationTracks(V,_,I,L,z);if(T)for(let p=0;p<T.length;p++)O.push(T[p])}let R=new a7(Z,void 0,O);return R2(R,$),R})}createNodeMesh(J){let Q=this.json,W=this,$=Q.nodes[J];if($.mesh===void 0)return null;return W.getDependency("mesh",$.mesh).then(function(Z){let K=W._getNodeRef(W.meshCache,$.mesh,Z);if($.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=$.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=$.weights[Y]});return K})}loadNode(J){let Q=this.json,W=this,$=Q.nodes[J],Z=W._loadNodeShallow(J),K=[],H=$.children||[];for(let X=0,U=H.length;X<U;X++)K.push(W.getDependency("node",H[X]));let Y=$.skin===void 0?Promise.resolve(null):W.getDependency("skin",$.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],E=X[1],G=X[2];if(G!==null)U.traverse(function(N){if(!N.isSkinnedMesh)return;N.bind(G,bE)});for(let N=0,F=E.length;N<F;N++)U.add(E[N]);if(U.userData.pivot!==void 0&&E.length>0){let N=U.userData.pivot,F=E[0];U.pivot=new v().fromArray(N),U.position.x-=N[0],U.position.y-=N[1],U.position.z-=N[2],F.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,W=this.extensions,$=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?$.createUniqueName(Z.name):"",H=[],Y=$._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push($.getDependency("camera",Z.camera).then(function(X){return $._getNodeRef($.cameraCache,Z.camera,X)}));return $._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new i8;else if(X.length>1)U=new K5;else if(X.length===1)U=X[0];else U=new R6;if(U!==X[0])for(let E=0,G=X.length;E<G;E++)U.add(X[E]);if(Z.name)U.userData.name=Z.name,U.name=K;if(R2(U,Z),Z.extensions)I7(W,U,Z);if(Z.matrix!==void 0){let E=new T0;E.fromArray(Z.matrix),U.applyMatrix4(E)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!$.associations.has(U))$.associations.set(U,{});else if(Z.mesh!==void 0&&$.meshCache.refs[Z.mesh]>1){let E=$.associations.get(U);$.associations.set(U,{...E})}return $.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,W=this.json.scenes[J],$=this,Z=new K5;if(W.name)Z.name=$.createUniqueName(W.name);if(R2(Z,W),W.extensions)I7(Q,Z,W);let K=W.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push($.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,E=Y.length;U<E;U++){let G=Y[U];if(G.parent!==null)Z.add(b$(G));else Z.add(G)}let X=(U)=>{let E=new Map;for(let[G,N]of $.associations)if(G instanceof L5||G instanceof z6)E.set(G,N);return U.traverse((G)=>{let N=$.associations.get(G);if(N!=null)E.set(G,N)}),E};return $.associations=X(Z),Z})}_createAnimationTracks(J,Q,W,$,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(N){if(N.morphTargetInfluences)Y.push(N.name?N.name:N.uuid)}if(W7[Z.path]===W7.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(W7[Z.path]){case W7.weights:U=r2;break;case W7.rotation:U=t2;break;case W7.translation:case W7.scale:U=_7;break;default:switch(W.itemSize){case 1:U=r2;break;case 2:case 3:default:U=_7;break}break}let E=$.interpolation!==void 0?jE[$.interpolation]:Q9,G=this._getArrayFromAccessor(W);for(let N=0,F=Y.length;N<F;N++){let q=new U(Y[N]+"."+W7[Z.path],Q.array,G,E);if($.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(q);K.push(q)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let W=NJ(Q.constructor),$=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)$[Z]=Q[Z]*W;Q=$}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function(W){return new(this instanceof t2?FZ:qJ)(this.times,this.values,this.getValueSize()/3,W)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gE(J,Q,W){let $=Q.attributes,Z=new R5;if($.POSITION!==void 0){let Y=W.json.accessors[$.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new v(X[0],X[1],X[2]),new v(U[0],U[1],U[2])),Y.normalized){let E=NJ(B8[Y.componentType]);Z.min.multiplyScalar(E),Z.max.multiplyScalar(E)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new v,X=new v;for(let U=0,E=K.length;U<E;U++){let G=K[U];if(G.POSITION!==void 0){let N=W.json.accessors[G.POSITION],F=N.min,q=N.max;if(F!==void 0&&q!==void 0){if(X.setX(Math.max(Math.abs(F[0]),Math.abs(q[0]))),X.setY(Math.max(Math.abs(F[1]),Math.abs(q[1]))),X.setZ(Math.max(Math.abs(F[2]),Math.abs(q[2]))),N.normalized){let M=NJ(B8[N.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new w5;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function d$(J,Q,W){let $=Q.attributes,Z=[];function K(H,Y){return W.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in $){let Y=GJ[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K($[H],Y))}if(Q.indices!==void 0&&!J.index){let H=W.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if(d0.workingColorSpace!==A5&&"COLOR_0"in $)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${d0.workingColorSpace}" not supported.`);return R2(J,Q),gE(J,Q,W),Promise.all(Z).then(function(){return Q.targets!==void 0?yE(J,Q.targets,W):J})}class OJ{constructor({assets:J={},width:Q=360,height:W=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=W,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",W=`precision highp float;varying vec2 uv;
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
    }`,$=(X,U)=>{let E=J.createShader(X);if(J.shaderSource(E,U),J.compileShader(E),!J.getShaderParameter(E,J.COMPILE_STATUS))throw Error(J.getShaderInfoLog(E));return E},Z=J.createProgram();if(J.attachShader(Z,$(J.VERTEX_SHADER,"attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}")),J.attachShader(Z,$(J.FRAGMENT_SHADER,`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],E)=>{let G=new Image;G.src=this.assets[X]??`spatial/faces/${X}.png`,await G.decode();let N=J.createTexture();J.activeTexture(J.TEXTURE0+E),J.bindTexture(J.TEXTURE_2D,N),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,G),J.uniform1i(J.getUniformLocation(Z,U),E)})),this.loaded=!0,this}express(J,Q,W=3){this.active={name:J,start:Q,duration:W}}step({time:J=0,emotion:Q=null,pointer:W=[0,0],paused:$=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,E=Y?.name??"rest",G=Y?.duration??1/0,N=(V)=>{return V=Math.max(0,Math.min(1,V)),V*V*(3-2*V)},F=Y?N(U/0.17)*N((G-U)/0.23):0,q={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(E))q.brow=E==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(E))q.smile=1;if(["warm","welcome"].includes(E))q.smile=0.55,q.brow=0.08;if(E==="lipbite")q.mouth=0.035,q.grimace=0.06;if(E==="squint")q.brow=0.3;if(E==="smirk")q.smile=0.65,q.brow=0.8;if(E==="wink")q.smile=0.6,q.brow=0.3;if(E==="focused")q.brow=0.15;if(E==="pondering")q.brow=0.42,q.mouth=0.08;if(E==="relieved")q.smile=0.36,q.brow=0.1;if(E==="skeptical")q.brow=0.72,q.smile=0.08;if(E==="startled")q.brow=0.32,q.mouth=0.55;if(E==="yawn")q.mouth=0.75;if(E==="laugh")q.smile=0.85,q.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(E))q.brow=0.15,q.smile=0.15;if(E==="parted")q.mouth=0.38;if(E==="open")q.mouth=1;if(["speech","conversation","talking"].includes(E)){let V=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],_=U*6%V.length,I=Math.floor(_),L=N(_-I);q.mouth=V[I]*(1-L)+V[(I+1)%V.length]*L}if(E==="tonguetip")q.tongue=0.38;if(E==="tongue")q.tongue=1;if(["sour","annoyed"].includes(E))q.grimace=1;if(E==="disagree")q.brow=0.32,q.grimace=0.3;let M=$?0:1-Math.exp(-X*17);for(let V of["brow","smile","mouth","tongue","grimace"])this.values[V]+=(q[V]*F-this.values[V])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,W[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,W[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let O=(J-this.blinkStart)/0.27,R=O<0||O>1?0:O<0.35?N(O/0.35):1-N((O-0.35)/0.65),D=this.gl;D.useProgram(this.program),D.viewport(0,0,this.canvas.width,this.canvas.height),D.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let C=["relieved","softblink"].includes(E)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:E==="yawn"?F*0.65:E==="drowsy"?F*0.45:E==="squint"?F*0.35:0;if(D.uniform1f(this.u.blink,H?1:Z?0:Math.max(C,R)),this.u.wink!==void 0)D.uniform1f(this.u.wink,E==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*F:0);for(let V of["brow","smile","mouth","tongue","grimace"])D.uniform1f(this.u[V],this.values[V]);if(this.u.lipbite!==void 0)D.uniform1f(this.u.lipbite,E==="lipbite"?F:0);return D.drawArrays(D.TRIANGLE_STRIP,0,4),this.state={name:E,blink:R,...this.values},this.state}}async function OZ(){this.faceTexture=new E8(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=I5;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new z6(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=I5,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse((W)=>{if(W.isBone&&W.name==="head")this.head=W,this.restHeadWorld=W.getWorldQuaternion(new t0);if(!W.isMesh)return;if(!W.geometry.attributes._eira_face)return;Q++;let $=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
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
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};W.material=Array.isArray(W.material)?W.material.map($):$(W.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var RZ={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var f9=Y2.clamp;class RJ{constructor(){this.root=new K5,this.rig=new K5,this.root.add(this.rig),this.clock=0,this.look=new v0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(E)=>E.charCodeAt(0)),W=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),$=new Response(W).arrayBuffer().then((E)=>new FJ().parseAsync(E,""));this.face=new OJ({assets:J});let[Z]=await Promise.all([$,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((E)=>{if(E.isBone)K[E.name]=E;if(E.isSkinnedMesh)E.frustumCulled=!1,E.skeleton.pose(),E.castShadow=!0,E.material.color.multiply(new I0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new R5().setFromObject(this.model),Y=H.getCenter(new v),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new k9(this.model),this.clips=new Map(Z.animations.map((E)=>[E.name.replace(/^Desktop_/,""),E]));let U=this.clips.get("CalmIdle");for(let[E,G]of Object.entries(RZ.pose)){let N=U.tracks.find((F)=>F.name===E+".quaternion");if(N)for(let F=0;F<N.values.length;F+=4)N.values.set(G,F)}await OZ.call(this),this.fingers=Object.values(K).filter((E)=>/^(thumb|index|middle|ring|pinky)_/.test(E.name)).map((E)=>[E,E.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r","hand_l","hand_r"].map((E)=>({bone:K[E],base:K[E].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.legs=["thigh_l","calf_l","foot_l","thigh_r","calf_r","foot_r"].map((E)=>({bone:K[E],base:K[E].quaternion.clone()})),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action){let W=J==="Walking"||J==="Running"?0.133:0.234;this.action.fadeOut(W),Q.fadeIn(W)}this.action=Q,this.active=J}say(J="warm",Q=3,W=!0){if(!this.ready)return;this.talkUntil=W?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,W,$){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="run"?"Running":Q==="jump"?"Arm_Stretch":Q==="kneel"?"Floor_Kneel":Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";if(this.play(H),this.legs.forEach((E)=>E.bone.quaternion.copy(E.base)),this.back)this.bones.spine_01.quaternion.copy(this.back);this.arms.forEach((E)=>E.bone.quaternion.copy(E.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase);let Y=Q==="walk"?f9((this.stride||1.56)/1.56,0.075,1.8):Q==="run"?f9(this.stride/3.45,0.75,1.32):Q==="jump"?0.74:1;this.action.setEffectiveTimeScale(Y),this.mixer.update(J),this.back=this.bones.spine_01.quaternion.clone(),this.legs.forEach((E)=>E.base.copy(E.bone.quaternion)),this.arms.forEach((E)=>E.base.copy(E.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[E,G]of this.fingers)E.quaternion.copy(G);this.look.lerp(new v0(f9(W,-1,1),f9($,-1,1)),1-Math.exp(-J*5));let{x:X,y:U}=this.look;if(this.head.quaternion.multiply(new t0().setFromEuler(new x5(U*0.14,X*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new t0().setFromEuler(new x5(0.012*Math.sin(1.7*Z),0,0))),Q==="jump"&&this.air){this.root.updateWorldMatrix(!0,!0);let E=this.bones,G=this.air,N=Math.min(1,G*2.7);for(let F of["r","l"]){let q=F==="r"?-1:1,M=(V,_,I)=>this.root.localToWorld(new v(V,_,I)),O=(V,_,I)=>new v(V,_,I).applyQuaternion(this.root.quaternion),R=E["upperarm_"+F],D=R.getWorldPosition(new v).add(O(0.48*q,q*0.131*G-0.061,-0.124));O2(R,E["lowerarm_"+F],E["hand_"+F],D,O(0.17*q,-1,-0.38),N);let C=M(q*0.174,(q>0?0.56:0.4)*G+0.078,q>0?0.24:-0.39);O2(E["thigh_"+F],E["calf_"+F],E["foot_"+F],C,O(q*0.25,0.41,1),N)}}if(this.reach){let{target:E,side:G,weight:N}=this.reach,F=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[q]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(q.name))q.rotateX(q.name.includes("_02_")?0.99:0.604)}if(O2(F["upperarm_"+G],F["lowerarm_"+G],F["hand_"+G],E,this.reach.pole||new v(G==="r"?-0.3:0.3,-1,0),N),this.reach.open){let{hand_r:q,middle_01_r:M}=F,O=q.getWorldPosition(new v).add(new v(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new t0)));q2(q,M,O,0.807*N)}}if(Q==="sit"){let E=this.bones;this.root.updateWorldMatrix(!0,!0);for(let G of["r","l"]){let N=G==="r"?-1:1,F=this.root.localToWorld(new v(N*0.142,0.643,0.22));O2(E["upperarm_"+G],E["lowerarm_"+G],E["hand_"+G],F,new v(N*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new t0)),0.985);let q=new v(-N*0.056,-0.052,0.15).applyQuaternion(this.root.quaternion);h9(E,G,q)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[X,U],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var E5=e0(1512481,0.49,0.21),VZ=e0(3744054,0.29,0.26,n0.deck.map),lE=e0(16770758,0.065,0.26),h2=e0(11739704,0.03,0.69),MJ=e0(16770758,0.01,0.88),mE=e0(1524025,0.03,0.78),N1=e0(16749652,0.76,0.26),LZ=t5(256,256,(J,Q,W)=>{J.fillStyle="#eeeeee",J.fillRect(0,0,Q,W);for(let $=0;$<32000;$++)J.fillStyle=p0()<0.5?"#5e383477":"#fff6dc88",J.fillRect(p0()*Q,p0()*W,p0()*3,0.9)});for(let J of[h2,MJ,mE])J.map=LZ,J.bumpMap=LZ,J.bumpScale=0.011;for(let J of[n0.plank,n0.deck,n0.dark,VZ])J.bumpMap=J.map,J.bumpScale=0.028;var K6=n0.gold,U5=n0.rim,YO=p5(16764534),XO=p5(16773314),y2=(J,Q,W,$,Z,K,H)=>Q6(J,Q,W,$,Z,K,H,"y",K,14);function DZ(J,Q,W,$,Z,K=0){let H=q6(J,Q,W,$);H.scale.setScalar(Z),H.rotation.z=K,y2(H,E5,0,0.03,0,0.64,0.082),y2(H,K6,0,0.1,0,0.53,0.14),y2(H,n0.silver,0,0.9,0,0.325,1.71);for(let X=0;X<5;X++)v5(H,X%2?N1:K6,0,0.33+0.146*X,0,0.346,0.077,"y");let Y=q6(H,0,1.69,0);Y.rotation.y=p0()*2,V0(Y,n0.silver,0,0,0,0.53,0.72,0.53,0.061),V0(Y,E5,0,0.36,0,0.075,0.014,0.47)}function LJ(J,Q,W,$,Z){y2(J,E5,Q,W+0.002,$,Z*1.12,0.021),y2(J,K6,Q,W+0.024,$,Z,0.04),y2(J,U5,Q,W+0.052,$,Z*0.72,0.024),V0(J,n0.brass,Q,W+0.068,$,0.083*Z,0.009,1.28*Z).rotation.y=p0()*3}function dE(J,Q,W,$){for(let Z of[-1,1]){V0(J,K6,Z*$/2,W+0.012,Q,0.074,0.022,2.46);for(let K=0;K<3;K++)v5(J,K===1?U5:K6,Z*($/2-0.52),W+0.009,Q,0.24+K*0.071,0.017,"y")}}function uE(J,Q){let W=q6(J),$=Q.b-Q.a,Z=-(Q.a+Q.b)/2,K=Q.y,H=Q.i===m6?24:15.6;V0(W,E5,0,K-1.42,Z,H,2.44,$,0.21),V0(W,n0.dark,0,K-0.22,Z,H,0.44,$,0.065);for(let Y of[-1,1]){let X=Z+Y*($/2-0.21);if(V0(W,K6,0,K-0.37,X+Y*0.17,H+0.02,0.14,0.13,0.024),V0(W,n0.gold,0,K+0.004,X,H,0.018,0.13),V0(W,U5,0,K+0.006,X-Y*0.23,H,0.018,0.031),Q.i!==m6||Y!==-1){V0(W,h2,0,K+0.018,X-Y*0.51,H,0.042,0.41);for(let E=-5;E<=5;E++)LJ(W,E*1.26,K,X-Y*0.94,0.127)}let U=Y*6.79;V0(W,E5,U,K+0.064,Z,1.24,0.13,$,0.06);for(let E=0;E<$-1;E+=1.67)DZ(W,U,K+0.1,Z+$/2-E-0.7,1.17,-Y*0.08);for(let E of[5.96,6.1])V0(W,K6,Y*E,K+0.012,Z,0.038,0.03,$);for(let E=0;E<$-3;E+=2.6)V0(W,VZ,Y*4.77,K+0.008,Z+$/2-E-1.81,1.95,0.013,2.38),LJ(W,Y*5.45,K+0.016,Z+$/2-E-1.8,0.185)}for(let Y of[1.73,1.92,1.97])v5(W,K6,0,K+0.006,Z,Y,0.017,"y");for(let Y=0;Y<24;Y++){let X=Y*X6/12;V0(W,K6,1.82*Y6(X),K+0.011,Z+1.82*a5(X),0.027,0.012,Y%3===0?0.146:0.06).rotation.y=X}for(let Y=-4;Y<=4;Y++){let X=1.04-0.127*Math.abs(Y);V0(W,K6,Y*0.18,K+0.012,Z,0.056,0.019,X*1.86,0.008),y2(W,U5,Y*0.18,K+0.028,Z+X,0.06,0.02)}for(let Y=0;Y<5;Y++)for(let X of[-1,1])V0(W,K6,X*(2.88+Y*0.085),K+0.007,Z,0.013,0.012,$-2.6);if(dE(W,Z,K,10.43),Q.i<m6)for(let Y of[-3.3,0,3.3])for(let X=-2;X<=2;X++){let U=-Q.b+0.046,E=1.18-0.2*Math.abs(X);V0(W,K6,Y+X*0.192,K+0.028,U+E*0.5,0.086,0.04,E)}return y5(W)}function cE(J,Q){let W=q6(J,0,Z6.find((Z)=>Z.a<Q&&Z.b>Q).y,-Q),$=2.16;for(let Z=-6;Z<=6;Z++){let K=2.16*Z;V0(W,E5,K,1.94,0,2.085,1.96,1.74,0.099),V0(W,h2,K,1.03,0,2.0500000000000003,0.28,1.73,0.062),V0(W,MJ,K,0.47,0,2.02,0.91,1.72,0.1),V0(W,n0.dark,K,2.96,0,2.0700000000000003,0.52,1.84,0.081);for(let H of[1.29,2.71])V0(W,K6,K,H,0,2.1100000000000003,0.055,1.77);y2(W,U5,K,7,0,0.082,8),y2(W,K6,K,3.28,0,0.31,0.16);for(let H of[-1,1])Q6(W,K6,K,1.97,H*0.88,0.288,0.062,"z"),Q6(W,n0.brass,K,1.97,H*0.92,0.215,0.034,"z"),V0(W,U5,K,1.97,H*0.95,0.056,0.34,0.018).rotation.z=0.73;if(Q===F2[0]){V0(W,E5,K,2.87,3.47,2.097,0.78,5.69,0.06),V0(W,h2,K,2.46,3.47,2.0700000000000003,0.098,5.64),V0(W,n0.deck,K,2.27,3.47,1.9500000000000002,0.34,5.47,0.07);for(let H of[-0.84,0.84])V0(W,K6,K+H,2.097,3.47,0.026,0.016,5.41)}}return y5(W)}function nE(){let J=q6(null);for(let[Q,W,$,Z,K]of[[MJ,1.08,1.68,1.99,-1.68],[h2,1.11,1.35,1.69,-1.72],[n0.plank,1.14,1.2,1.52,-1.79]]){let H=new U2(1,1,W*2,36);H.rotateZ(X6/2),H.scale(1,$,Z);let Y=H.attributes.position;for(let X=0;X<Y.count;X++)Y.setZ(X,Y.getZ(X)*(1+Y.getY(X)*0.103)+Y.getY(X)*0.22);H.computeVertexNormals(),X5(J,H,Q,0,K,0)}for(let Q of[-1,1])Q6(J,E5,Q*1.198,-2.36,12,0.73,0.11,"x"),Q6(J,n0.brass,Q*1.261,-2.36,12,0.57,0.052,"x"),Q6(J,U5,Q*1.317,-2.36,12,0.28,0.085,"x"),V0(J,n0.brass,Q*1.365,-2.36,12,0.028,0.38,0.07).rotation.x=0.74,Q6(J,n0.dark,Q*1.145,-1.96,0.14,0.45,0.04,"x"),Q6(J,K6,Q*1.175,-1.96,0.14,0.26,0.06,"x"),Q6(J,E5,Q*1.21,-1.96,0.14,0.128,0.03,"x");Q6(J,n0.plank,0,-2.36,5.83,0.33,12.6,"z");for(let Q of[1.64,1.99,10.5,10.8])Q6(J,K6,0,-2.36,Q,0.385,0.157,"z");V0(J,n0.dark,0,-2.36,11.9,1.36,1.51,2.75,0.28),Q6(J,K6,0,-2.36,12,1,2.35,"x"),y5(J);for(let Q of J.children)Q.position.set(0,2.36,-12);return J}var x9=t5(128,128,(J,Q,W)=>{let $=J.createLinearGradient(0,0,0,W);for(let[Z,K]of[[0,"#651d0a"],[0.11,"#cc6333"],[0.31,"#ffb068"],[0.46,"#fff0ae"],[0.73,"#dc8b56"],[1,"#651d0a"]])$.addColorStop(Z,K);J.fillStyle=$,J.fillRect(0,0,Q,W)});x9.wrapT=Z2;x9.repeat.y=175;var VJ=e0(16766373,0.64,0.3,x9);VJ.bumpMap=x9;VJ.bumpScale=0.049;function sE(J,Q){let W=Z6[Q],$=Z6[Q+1],Z=$.a-W.b,K=q6(J),H=58,Y=12,X=[],U=q6(K);for(let G of[-3.3,0,3.3]){let N=new U2(0.136,0.136,Z,12,58,!0);N.rotateX(X6/2);let F=N.attributes.position.array.slice(),q=VJ.clone();if(Q>2)q.map=null,q.color.setHex(Q===3?16768419:12245247),q.metalness=0.8;let M=[];for(let R of[-0.68,-0.32,0,0.32,0.68]){let D=X5(K,N,q,G+R,-0.13,-W.b-Z/2);D.frustumCulled=!1,D.castShadow=!1,M.push(D)}let O=v2(K,G,0.1,-W.b-1.2,3.8,16755497,0);X.push({x:G,g:N,m:q,templates:F,flash:O})}let E=[];for(let G of[-1,1]){for(let N of[-0.33,0,0.33])P7(U,N1,[G*5.56+N,W.y-2.96,-W.b],[G*5.56+N,$.y-2.96,-$.a],0.16);for(let[N,F,q]of[[W.b,W.y,-1],[$.a,$.y,1]]){let M=q6(J,5.56*G,F,-N);V0(M,h2,0,-1.62,q*0.14,0.83,3.31,0.109,0.041);for(let O of[-0.31,0.31])V0(M,U5,O,-1.62,q*0.208,0.02,3.2,0.009);V0(M,h2,0,0.044,-q*0.51,0.83,0.08,1.45,0.034),LJ(M,0,0.091,-q*0.92,0.15);for(let O=0;O<7;O++)V0(M,n0.dark,0,-0.39-O*0.419,q*0.218,0.69,0.072,0.054);E.push({tape:y5(M),dir:q})}}for(let G=-8;G<=8;G++)P7(U,K6,[G*0.53,W.y-4,-W.b],[G*0.53,$.y-4,-$.a],0.038,6);return y5(U),(G)=>{for(let{x:N,g:F,m:q,templates:M,flash:O}of X){let R=G.impulses.find((_)=>_.gap===Q&&_.x===N),D=R&&G.time-R.t<2,C=[G.player,G.e].find((_)=>_.gap===Q&&_.state==="charge"&&U1(_.x)===N);q.emissive.setHex(16742434),q.emissiveIntensity=C?0.42:D?Math.exp(-(G.time-R.t)*3.25)*1.6:0.054;let V=F.attributes.position;for(let _=0;_<=58;_++){let I=W.b+Z*_/58,z=R8(Q,I);if(C)z+=w9(G.time-C.start,C.launch-G.time)*Math.exp(-((C.d-I)**2)*0.24);if(D)z+=R$(G.time-R.t,I-R.d);for(let T=_*13;T<(_+1)*13;T++)V.setY(T,z+M[3*T+1])}V.needsUpdate=!0,O.position.y=W.y+0.22,O.material.opacity=C?0.38:D?0.83*Math.exp(-(G.time-R.t)*4.18):0}for(let{tape:N,dir:F}of E)N.rotation.x=-F*(0.067+Y6(G.time*3+Q)*0.027)}}function iE(J,Q,W,$,Z){let K=q6(J,0,$,Z);V0(K,E5,23*Q,0.71,0,3.52,15,25,0.32),V0(K,n0.dark,21.16*Q,1.74,0,0.52,10,25),V0(K,K6,Q*21.55,7.36,0,3.21,0.36,24.94,0.165),V0(K,h2,Q*20.78,4.27,0,0.36,0.78,25);for(let Y=0;Y<13;Y++){let X=Q*(10.61+Y*0.77);for(let U=0;U<3;U++)Q6(K,Y%3===0?N1:U5,X+0.17*U,3.96+0.185*Y,-0.12,0.044,25.9,"z",0.044,6);DZ(K,X,4+0.185*Y,9-Y*0.86,0.64)}for(let Y=0;Y<3;Y++){let X=Q*(15.9+Y*2.35);Q6(K,K6,X,9-Y*0.6,0,0.898,25.06,"z"),Q6(K,U5,X,9.86-Y*0.6,0,0.103,25,"z")}let H=q6(K,Q*15,4.71,3);H.rotation.z=Q*0.22,V0(H,n0.brass,0,-0.5,0,13.2,0.91,1.27,0.12);for(let Y=-2;Y<=2;Y++)Q6(H,K6,Y*2.58,-0.38,0,0.3,1.34,"z");for(let Y=-1;Y<=1;Y++){let X=14.52*Q;Q6(K,E5,X,2.4,Y*7.61,2.99,1.71,"x");for(let U of[2.26,2.74])v5(K,K6,X-Q*0.92,2.4,Y*7.61,U,0.178,"x");Q6(K,n0.brass,X-Q*0.94,2.4,Y*7.61,0.71,0.3,"x"),Q6(K,U5,X-Q*1.12,2.4,Y*7.61,0.36,0.1,"x")}for(let Y of[7.6,8.35,9.1])for(let X of[-0.19,0,0.19])Q6(K,U5,Q*Y+X,6.39,0,0.071,25,"z",0.071,8);for(let Y=0;Y<17;Y++){let X=Q*(8.16+Y*0.683);P7(K,Y%2?N1:U5,[X,-2+Y*0.25,12.5],[X-Q*3,1.4+Y*0.25,-12.5],0.057)}if(W===8){V0(K,E5,Q*14,5,-12.49,14,9.4,0.62,0.19);for(let Y=0;Y<4;Y++)V0(K,K6,Q*14,2+Y*2.36,-12.1,14,0.18,0.2)}if(W%2===0){let Y=q6(K,Q*15.3,5,-11);Y.scale.set(8.13,8.13,1),v5(Y,K6,0,0,0,1,0.118,"z",X6),v5(Y,U5,0,0,0.96,1,0.045,"z",X6);for(let X=0;X<9;X++){let U=X6*X/8;Q6(K,n0.gold,Q*15.3+8*a5(U),5+8*Y6(U),-9.85,0.29,0.31,"z")}}return y5(K),K}function oE(J){let Q=q6(J);for(let W=-18;W<=18;W++){let $=3.63*W;if(V0(Q,lE,$,-2,-210,3.54,3.7,21,0.14),V0(Q,n0.plank,$,-4.63,-210,3.55,1.83,20),![2,6].includes((W%7+7)%7))V0(Q,E5,$+1.81,1.14,-205,2.11,3,11.06,0.105)}V0(Q,E5,0,-6.8,-210,150,3,26),V0(Q,h2,0,0.26,-199.8,145,1.6,0.41),V0(Q,K6,0,-0.38,-220.6,148,0.33,0.31),y5(Q)}function BZ(J){let Q=[],W=[],$=[],Z=[],K=[],H=nE(),Y=[],X=T9().map((F)=>{let q=Z6.find((R)=>R.a<F.d&&R.b>F.d).y,M=p5(13602394),O=q6(J);for(let R of[-1,1]){let D=-(F.d+R*F.line);V0(O,M,0,q+0.045,D,11.86,0.02,0.065);for(let C of[-4.7,0,4.7])for(let V of[-1,1]){let _=V0(O,M,C+V*0.159,q+0.05,D-R*0.34,0.394,0.021,0.055);_.rotation.y=V*R*0.59}}return y5(O),M});for(let F of X1)for(let q of[-1,1]){let M=q6(J,q*13.95,6.43,-F);M.rotation.y=q*X6/2;let O=H.clone();O.scale.x=1.77,M.add(O),Y.push({head:O,d:F});let R=q6(J);for(let D=0;D<8;D++)Q6(R,U5,q*(0.5+0.47*D),8.83,-F,0.065,8.48,"z");V0(R,K6,q*4.44,8.83,-F,0.31,0.39,9.21);for(let D of[-1,1])V0(R,K6,q*2.33,1.813,-F+D*2.39,4.62,0.026,0.076);y5(R)}for(let F=0;F<9;F++){let q=4-F*25,M=F<2?0:F<4?1.8:F<6?3.9:F<7?6.6:8.35,O=q6(J);V0(O,n0.deck,0,M-8,q,57,1.5,25);for(let R=-4;R<=4;R++)V0(O,n0.brass,0,M-7.06,q+R*2.76,47,0.44,0.28);if(F<7){let R=q6(O,-19,M+13,q);R.rotation.z=0.38,V0(R,E5,0,0,0,60,0.85,25.04);for(let D of[-2,1,11,26])V0(R,K6,D,-0.454,0,0.184,0.076,25);for(let D=0;D<16;D++)P7(O,N1,[-22,M+11+D*0.16,q+12.5],[-5,M+15+D*0.16,q-12.5],0.061)}Q.push({o:y5(O),d:-q});for(let R of[-1,1]){Q.push({o:iE(J,R,F,M,q),d:-q});for(let D=0;D<5;D++){let C=(7.85+D%2*0.63)*R,V=-q+D*5-10,_=H.clone();if(J.add(_),_.position.set(C,M+3.96,-V+12),V>188){_.removeFromParent();continue}K.push({root:_,index:(D+(R===1?1:0))%5,d:V})}}}for(let F of Z6){if(Q.push({o:uE(J,F),d:(F.a+F.b)*0.5}),F.i===m6)continue;Z.push({fn:sE(J,F.i),d:F.b});for(let q of[F.b+1.15,Z6[F.i+1].a-1.15])for(let M of[-3.3,0,3.3]){let O=H.clone();O.scale.set(0.86,0.86,0.54),O.position.set(M,R8(F.i,q)-0.269-2.0296,-q+6.48),J.add(O),W.push({root:O,d:q,index:0})}}for(let F of F2)$.push({o:cE(J,F),g:F,y:Z6.find((q)=>q.a<F&&q.b>F).y});oE(J);let U=[...K,...W];for(let F of U)F.root.removeFromParent();let E=H.children.filter((F)=>F.isMesh).map((F)=>{let q=new X8(F.geometry,F.material,U.length);return q.instanceMatrix.setUsage(L4),q.frustumCulled=!1,q.castShadow=q.receiveShadow=!0,J.add(q),F.updateMatrix(),{mesh:q,local:F.matrix}}),G=new T0,N=Array(5).fill(0);return{parts:K,beams:W,blocks:$,strikes:Y,rows:N,update(F,q,M=!1){let O=-q.position.z,R=(V,_)=>Math.abs(V-O)<_;for(let{o:V,d:_}of Q)V.visible=R(_,68);for(let{d:V,fn:_}of Z)if(R(V,55))_(F);for(let V of $)V.o.position.y=V.y+(M?8.8:F.opening(V.g)*8.8);for(let{head:V,d:_}of Y)V.rotation.x=-0.288*(1-(M?1:F.opening(_)));for(let[V,_]of F.passages.entries())X[V].color.setHex(M?16371070:_.canStart(_.line)?6553569:_.open?16737557:12154948);N.fill(0);let D=(V,_)=>{let I=_$(V);N[I]=Math.max(N[I],k$(F.time-_))};for(let V of F.music.hits)D(V,V.t);F.music.upcoming(F.time+0.19,D);let C=0;for(let V of[K,W])for(let _ of V){if(_.root.visible=R(_.d,44),!_.root.visible)continue;let I=V===W?0.33:0.46;_.root.rotation.x=-I*(1-N[_.index]),_.root.updateMatrix();for(let{mesh:L,local:z}of E)L.setMatrixAt(C,G.multiplyMatrices(_.root.matrix,z));C++}for(let{mesh:V}of E)V.count=C,V.instanceMatrix.needsUpdate=!0}}}function aE(){return t5(2048,1024,(J,Q,W)=>{let $=J.createLinearGradient(0,0,0,W);for(let[H,Y]of[[0,"#06101f"],[0.35,"#25314b"],[0.51,"#8e5a56"],[0.73,"#31202b"],[1,"#0c0e18"]])$.addColorStop(H,Y);J.fillStyle=$,J.fillRect(0,0,Q,W);function Z(H,Y,X,U=1){let E=J.createRadialGradient(H,Y,0,H,Y,X);E.addColorStop(0,"rgba(255,255,219,"+U+")"),E.addColorStop(0.14,"rgba(255,207,122,"+U+")"),E.addColorStop(0.41,"rgba(248,135,47,"+U*0.35+")"),E.addColorStop(1,"#ff912500"),J.fillStyle=E,J.fillRect(H-X,Y-X,X*2,X*2)}for(let H=0;H<32;H++){let Y=H*64;J.fillStyle="#140e1b",J.fillRect(Y+4,312,55,484);for(let X=0;X<20;X++)J.fillStyle=["#7b3032","#45152a","#310f24","#af4640"][X%4],J.globalAlpha=0.4+p0()*0.45,J.fillRect(Y+X*1.6,315,p0()*6,322);J.globalAlpha=1,J.fillStyle="#a46132",J.fillRect(Y+1,258,5,462);for(let X=0;X<3;X++)J.beginPath(),J.arc(Y+32,312-X*6,28,X6,2*X6),J.lineWidth=3,J.strokeStyle="#bb7748",J.stroke();Z(Y+32,303,35,0.76)}for(let H=0;H<4;H++){J.save(),J.translate(0,373+100*H),J.fillStyle="#1b1012",J.fillRect(0,0,Q,55),J.fillStyle="#722335",J.fillRect(0,4,Q,32);for(let Y of[0,5,28,32,41])J.fillStyle=Y===32?"#ebaf5f":"#9b6239",J.fillRect(0,Y,Q,3);for(let Y=0;Y<80;Y++){let X=Y*25.6;if(J.beginPath(),J.arc(X+13,11,11,0,X6),J.strokeStyle="#ca8740",J.lineWidth=2,J.stroke(),Z(X,15,6,0.83),Z(X,40,9,0.88),Y%2===0)for(let U=-1;U<=1;U++)Z(X+U*10,-22+K(U)*9,21);for(let U=0;U<9;U++)J.fillStyle="#221118",J.fillRect(X+p0()*26,-p0()*14,5,16)}J.restore()}function K(H){return Math.abs(H)}for(let H=0;H<1800;H++){let Y=p0()*Q,X=768+p0()*256;if(J.fillStyle=p0()<0.4?"#361629":"#160f1a",J.fillRect(Y,X,18,14),p0()<0.18)Z(Y,X,p0()*15,0.65)}})}function rE(J,Q){let W=new C6;W.setAttribute("position",new B6(Q,3));let $=t5(64,64,(K)=>{let H=K.createRadialGradient(32,32,0,32,32,32);for(let[Y,X]of[[0,"#ffffe4"],[0.12,"#ffd991"],[0.26,"#ffae43aa"],[1,"#f6772600"]])H.addColorStop(Y,X);K.fillStyle=H,K.fillRect(0,0,64,64)}),Z=new D7({color:16770753,size:2.9,map:$,depthWrite:!1,transparent:!0,fog:!1,blending:A2});J.add(new B7(W,Z))}function kZ(J){J.background=new I0(1385272);let Q=aE();Q.wrapS=Z2,Q.repeat.x=3;let W=new M5({map:Q,side:t6,fog:!1}),$=X5(J,new U2(201,201,246,140,1,!0),W,0,20,-109);$.castShadow=!1;let Z=q6(J),K=[],H=p5(7685427),Y=p5(15576163),X=p5(16772533);for(let[q,M,O,R]of[[21,23,-59,0.8],[-29,30,-93,1],[-12,23,-239,1.12],[48,33,-205,1.47],[14,20,-9,0.66]]){let D=q6(Z,q,M,O);D.scale.setScalar(R),Q6(D,H,0,29,0,0.12,69);for(let C=0;C<4;C++){let V=[2.5,4.6,6.7,3.8][C],_=6-C*3.1;v5(D,H,0,_,0,V,0.26,"y"),v5(D,Y,0,_+0.25,0,V,0.11,"y");for(let I=0;I<18;I++){let L=I*X6/9,z=V*a5(L),T=V*Y6(L);P7(D,Y,[0,_+6.6,0],[z,_,T],0.038,5),Q6(D,X,z,_+0.72,T,0.101,1,"y",0.077,6),Q6(D,Y,z,_-0.92,T,0.04,1.87,"y",0.062,6),K.push(q+z*R,M+R*(_+1.12),O+T*R)}}v2(J,q,M,O,27*R,16750130,0.45)}y5(Z),Z.traverse((q)=>{q.castShadow=!1}),rE(J,K);let U=[],E=[];for(let q=0;q<5300;q++)U.push((p0()-0.5)*53,p0()*27-6,-p0()*235+14),E.push(p0()**2*0.063+0.008);let G=new C6;G.setAttribute("position",new B6(U,3)),G.setAttribute("r",new B6(E,1));let N=new B7(G,new V5({uniforms:{time:{value:0},height:{value:780},hit:{value:0}},vertexShader:`
    attribute float r;uniform float time,height,hit;varying float strength;
    void main(){
      vec3 p=position;
      p.x+=.38*sin(time*.45+p.y*5.);p.y+=.4*cos(time*.7+p.x)+hit*.38;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(r*height/(-mv.z),1.,22.);
      strength=(1.-smoothstep(13.,44.,-mv.z))*smoothstep(.1,2.,-mv.z)*(.53+.33*sin(p.z*54.+time)+hit*.26);
    }`,fragmentShader:`varying float strength;void main(){float a=1.-smoothstep(.07,.5,distance(gl_PointCoord,vec2(.5)));
    gl_FragColor=vec4(1.,.82,.48,a*strength);}`,transparent:!0,depthWrite:!1,blending:A2}));J.add(N);let F=q6(J);for(let q=0;q<42;q++){let M=new V5({vertexShader:"varying vec2 q;varying float d;void main(){q=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 q;varying float d;void main(){float a=pow(max(0.,sin(q.x*3.14159)),2.)*smoothstep(.0,.45,q.y)*smoothstep(0.,5.,d)*(1.-smoothstep(32.,64.,d));gl_FragColor=vec4(1.,.75,.41,a*.065);}",transparent:!0,blending:A2,depthWrite:!1,side:e6}),O=X5(F,new T5(p0()*6+1,51),M,p0()*16-7,10,-q*5.21);O.rotation.z=-0.66,O.rotation.y=-0.28}return(q,M)=>{let O=N.material.uniforms;O.time.value=q.time,O.height.value=M,O.hit.value=q.shakes}}var OO=p5(6619119);function b9(J,Q,W,$,Z,K,H){let Y=new N8(Z,K,H,1.77);return Y.position.set(Q,W,$),J.add(Y),Y}class DJ{ratio=1;dip=0;flight=0;sway=0;reach=0;crouch=0;async init(J,Q,W){let $=this.renderer=new n4({canvas:Q,antialias:!0,powerPreference:"high-performance"});this.optics=new HJ($),$.info.autoReset=!1,$.shadowMap.enabled=!0,$.shadowMap.type=q7;let Z=this.scene=new K8;this.cam=new p6(67,1,0.032,455),this.resize();let K=this.e=new RJ;K.root.scale.setScalar(0.893),Z.add(K.root);let H=K.load(W);Z.environment=j$(),Z.environmentIntensity=0.53,Z.fog=new n8(3154742,0.032),this.dust=kZ(Z);let Y=this.sun=new z7(16766618,2.7);Y.castShadow=!0,Y.shadow.mapSize.set(1536,1536),Y.shadow.normalBias=0.023,Y.shadow.bias=-0.00023,Object.assign(Y.shadow.camera,{left:-14,right:14,bottom:-14,top:14,near:0.1,far:69}),Y.shadow.camera.updateProjectionMatrix(),Z.add(Y,Y.target,new M9(15002367,9460071,1.08));let X=new z7(9161471,1.48);X.position.set(-6,4,-9),Z.add(X),this.key=b9(Z,0,2,2,16765862,2.55,3.8),this.warm=b9(Z,0,4,0,16756040,36,13),this.hit=b9(Z,0,1,0,16741916,12,9),this.backlight=v2(Z,2,4,-5,9,16755265,0.53),this.contact=$J(Z,0,0.022,0,1.26,1.24),this.piano=BZ(Z),await H,this.listener=h$(Z,K),this.read=x$(Z,K),this.title(0,J)}resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.updateProjectionMatrix();let W=Math.min(devicePixelRatio,1.55,Math.sqrt(2190000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*W),Math.round(Q*W),!1)}title(J,Q){let W=this.cam,$=W.aspect<0.93,Z=Math.sin(J*0.19);W.position.set($?-1.35:-1.05+Z*0.081,$?2.19:2.02,-23.94),W.fov=$?62:46,W.rotation.set($?-0.55:-0.345,$?-0.065:0.125,0,"YXZ"),W.updateProjectionMatrix();let K=this.e;K.root.position.set($?-1.04:-0.53,1.3,-26.91),K.root.rotation.y=-0.55,W.position.y+=1.3,K.step(0.029411764705882353,"idle",0.45,0.74+0.26*Y6(J*0.71)),this.read(J,!0),this.optics.u.title.value=1,this.optics.u.fade.value=0,this.lights(Q,J,!0),this.piano.update(Q,W,!0),this.draw()}lights(J,Q,W=!1){let $=this.cam,Z=this.e,K=$.position;this.contact.position.copy(Z.root.position),this.contact.position.y+=0.047+0.48*this.crouch,this.contact.visible=W||J.e.state==="walk",this.sun.position.copy(K).add(F6(19,24,-14)),this.sun.target.position.copy(K),this.sun.target.position.y-=1,this.key.intensity=W?3.77:2.55+Z.air*3.4,this.key.position.copy(Z.root.position).add(F6(0.41,1.72,1.16).applyQuaternion(Z.root.quaternion)),this.warm.position.copy(K).add(F6(2.88,2.32,-5.7)),this.hit.position.set(J.player.x,J.player.y+0.68,-J.player.d-1.6),this.hit.intensity=W?0:4+29*Math.exp(-Math.max(0,J.time-J.beat)*6)+J.shakes*25,this.backlight.position.copy(K).add(F6(6,4.7,-13)),this.backlight.material.opacity=W?0.6:0.23,this.dust({time:Q,shakes:J.shakes},this.renderer.domElement.height)}update(J,Q){let{cam:W,e:$}=this,Z=J.player,K=J.e,H=J.time,Y=Z.state==="fly",X=Y?Math.sin(X6*(H-Z.start)/Z.duration):0;this.flight=c6(this.flight,X,Q,10);let U=H-Z.land,E=Math.exp(-U*7)*Y6(20*U),G=M6(Z.stride/2.5,0,1);this.sway=c6(this.sway,G,Q,8);let N=J.shakes,F=Math.exp(-(H-J.beat)*9),q=J.seated&&H>J.music.end?0.009*Y6((H-J.music.end)*47)*Math.exp(-(H-J.music.end)*0.43):0,M=Z.state==="recoil"?Y6(X6*(H-Z.start)/0.48):0,O=1.57-0.44*M-0.844*J.seatMix-0.195*E+0.021*this.sway*Y6(12*H)+Y6(57*H)*(0.024*N+0.008*F)+q;W.position.set(Z.x,Z.y+O,-Z.d),this.dip=c6(this.dip,Z.state==="charge"?-0.186:Z.state==="low"?0.21:0,Q,7),W.rotation.set(J.pitch+0.115*M+this.dip-0.21*this.flight-0.033*E,J.yaw,0.0024*Y6(H*5)*this.sway+0.009*N*Y6(H*29)-0.0039*Z.vx*this.flight,"YXZ");let R=(W.aspect<0.93?80:67)+this.flight*9+5*J.seatMix;if(W.fov!==R)W.fov=R,W.updateProjectionMatrix();$.root.visible=Math.hypot(Z.x-K.x,Z.d-K.d)>0.38||Math.abs(Z.y-K.y)>1.9,this.crouch=c6(this.crouch,K.mode==="sit"?1:0,Q,8),$.root.position.set(K.x,K.y-0.48*this.crouch,-K.d-0.578*this.crouch),$.root.rotation.y=K.yaw,$.stride=K.stride,$.air=K.state==="fly"?Math.max(0,Y6(X6*(H-K.start)/K.duration)):0,$.root.rotation.z=0.108*$.air;let D=Math.atan2(Z.x-K.x,K.d-Z.d)-K.yaw;this.reach=c6(this.reach,K.help||K.offer?1:0,Q,6),$.reach=this.reach>0.05?{target:K.help?F6(Z.bank*5.42,K.y+0.19,-K.d+0.4*Z.dir):F6(K.x-0.31,K.y+1.16,-K.d+0.72),open:!0,side:"r",weight:this.reach}:null,$.step(Math.min(Q,0.1),K.mode,Y6(D),K.help?1:M6((K.y-Z.y)*0.45,-1,1)),this.read(H),this.listener(J),f$($,J);let C=this.optics.u;C.title.value=0,C.fade.value=1-N6(2.85,3.98,H),C.night.value=N6(36,56,Z.d)*N6(103,77,Z.d),C.end.value=N6(169,190,Z.d),this.lights(J,H),this.piano.update(J,W)}draw(){this.renderer.info.reset(),this.optics.draw(this.scene,this.cam)}}var $6=(J)=>document.getElementById(J),_Z=window.ASSETS,m0=new t4,h5=new DJ,M2=new e4,_8=$6("world"),p9=new Set,g9,$7=!1,L2=!1,e5=!1,CZ=!1,G5,W5,A7=matchMedia("(pointer:coarse)").matches,B5={x:0,z:0,pitch:0,yaw:0},k8=(...J)=>Number(J.some((Q)=>p9.has(Q)));function PZ(){if($7||!CZ)return;$7=!0,M2.unlock(),$6("home").style.opacity=0,h5.update(m0,0.016666666666666666),h5.draw(),$6("home").style.pointerEvents="none",setTimeout(()=>$6("home").hidden=!0,1050),$6("hud").hidden=!1,M2.tick(m0),g9=requestAnimationFrame(_J)}function IZ(){p9.clear(),e5=!1,m0.hold=!1,G5=null,W5=null,$6("stick").hidden=!0,B5.pitch=B5.yaw=0}function l9(){if(!$7)return;if(L2=!L2,$6("hud").hidden=L2,$6("stopped").hidden=!L2,$6("controls").textContent=A7?"Walk on the left, look on the right. Step onto a string and wait for the strike. At the glowing line, wait for the lift and tap Dash.":`WASD or arrows to walk, Shift to run
Drag to look around
Space to follow Eira, E to interact
At the turquoise line, walk or press E to dash
On a string, E boosts your jump. Press just before the strike for a long leap.
Esc to pause, M for sound`,IZ(),L2)cancelAnimationFrame(g9),M2.ctx?.suspend();else M2.unlock(),g9=requestAnimationFrame(_J)}$6("pause").onclick=l9;$6("resume").onclick=l9;$6("start").onclick=PZ;document.querySelectorAll(".fresh").forEach((J)=>J.onclick=()=>location.reload());$6("follow").onclick=()=>e5=!e5;function kJ(){if(!m0.nearbyPassage&&!m0.player.dash)e5=!1;m0.act()}$6("action").onclick=kJ;function AZ(){$6("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z '+(M2.enabled?"M16 8Q20 12 16 16M19 5Q26 12 19 19":"M16 9l6 6M22 9l-6 6")+'"/></svg>'}AZ();$6("sound").onclick=()=>{M2.switch(),AZ()};window.addEventListener("keydown",(J)=>{if(J.metaKey||J.ctrlKey||J.altKey)return;let Q=J.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q))J.preventDefault();if(!$7){if(Q==="Enter"||Q==="Space")PZ();return}if(!J.repeat&&Q==="Escape"){l9();return}if(L2)return;if(p9.add(Q),!J.repeat&&Q==="KeyE")kJ();if(!J.repeat&&Q==="KeyM")$6("sound").click();if(Q!=="Space"&&Q!=="KeyM"&&Q!=="KeyE")e5=!1});window.addEventListener("keyup",(J)=>p9.delete(J.code));window.addEventListener("blur",IZ);document.addEventListener("visibilitychange",()=>{if(document.hidden&&$7&&!L2)l9()});_8.addEventListener("pointerdown",(J)=>{if(!$7||L2)return;_8.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")A7=!0;if(A7&&Q.x<innerWidth*0.45&&!W5){W5={...Q,h:0,v:0};let W=$6("stick");W.hidden=!1,W.style.left=Q.x-52+"px",W.style.top=Q.y-52+"px",W.firstElementChild.style.transform="none",e5=!1}else if(!G5)G5=Q});_8.addEventListener("pointermove",(J)=>{if(G5&&J.pointerId===G5.id){let Q=3.35/Math.max(600,Math.min(innerWidth,innerHeight*1.52)),W=J.clientX-G5.x,$=J.clientY-G5.y;if(G5.x=J.clientX,G5.y=J.clientY,G5.d+=Math.abs(W)+Math.abs($),B5.yaw-=W*Q,B5.pitch-=$*Q,G5.d>4)e5=!1,m0.hold=!1}if(W5&&J.pointerId===W5.id){let Q=J.clientX-W5.x,W=J.clientY-W5.y,$=Math.max(42,Math.hypot(Q,W));W5.h=Q/$,W5.v=-W/$,$6("stick").firstElementChild.style.transform="translate("+W5.h*39+"px,"+-W5.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])_8.addEventListener(J,(Q)=>{if(G5&&Q.pointerId===G5.id){if(J==="pointerup"&&G5.d<7)kJ();G5=null}if(W5&&Q.pointerId===W5.id)W5=null,$6("stick").hidden=!0});_8.oncontextmenu=(J)=>J.preventDefault();function tE(){for(let J of m0.events)if(J.face)h5.e.say(J.face,J.seconds,!J.quiet);else M2.fx(J.fx);m0.events.length=0}function F1(J,Q){let W=$6(J);if(W.textContent!==Q)W.textContent=Q}function eE(){let J=m0.player,Q=$6("credits"),W=m0.creditsOpacity;if(W>0)Q.style.opacity=W;if(Q.hidden=W===0,$6("action").hidden=!m0.hint,F1("action",(A7?"":"E  ·  ")+m0.hint),m0.seated)e5=!1;$6("follow").hidden=m0.seated,$6("follow").classList.toggle("on",e5),F1("follow",e5?"Stop":"Follow Eira"),F1("chapter",["I","II","III","IV","V","VI","VII"][J.i]+"  ·  "+O$[J.i]),$6("chapter").style.opacity=m0.time-m0.chapterAt<4&&!m0.seated?"1":"0",$6("sub").classList.toggle("secret",m0.seated),F1("sub",m0.time<m0.until?m0.subtitle:"");let $="";if(!m0.guiding&&!m0.seated){if(m0.byEdge&&!m0.leftSeat)$="Approach the edge to sit together";else if(J.state==="low")$="Follow the lower string to the red ribbon";else if(J.state==="charge")$="The string will catch you";else if(J.i===0&&J.d<5&&m0.time<12)$=A7?"Walk on the left, look on the right":"WASD  ·  Walk      /      Mouse  ·  Look      /      Space  ·  Follow Eira";else if(J.i===0&&J.state==="walk")$="Step onto the string and wait for the strike";else if(J.i===1&&J.state==="walk"&&m0.time-m0.chapterAt<6)$=A7?"Tap Higher just before the strike to boost your jump":"Press E on the string to fly higher"}let Z=m0.nearbyPassage,K=Z?.canStart(Math.abs(Z.d-J.d),5.55),H=Z?.canStart(Math.abs(Z.d-J.d));if(Z){let Y=Z.open?"Too late. Wait for the next lift":"Wait for the lift";if($=H?"Walk now":K?"You can dash through":Y,J.blocked)$=K?"Now! Tap Dash":"Stop moving and wait for the lift";else if(m0.guiding)$=K?A7?"Tap Dash":"Now!  E  ·  Dash":"Time your dash"}if(J.inside&&!J.dash)$="Keep moving";if(J.state==="walk"&&J.kick&&m0.time-J.kick.time<1.38&&!K)$="Again. Start as it rises";if(J.state==="recoil")$="Strike!";$6("action").classList.toggle("go",!!K),F1("guide",$)}var zZ=0,BJ=0;function _J(J){if(L2)return;let Q=Math.max(0,M2.now()-m0.time);if(B5.x=k8("KeyD","ArrowRight")-k8("KeyA","ArrowLeft")+(W5?.h||0),B5.z=k8("KeyW","ArrowUp")-k8("KeyS","ArrowDown")+(W5?.v||0),B5.guide=e5||k8("Space")&&!B5.x&&!B5.z,B5.tall=h5.cam.aspect<0.93,B5.fast=k8("ShiftLeft","ShiftRight"),m0.tick(Q,B5),B5.yaw=B5.pitch=0,tE(),M2.tick(m0),h5.update(m0,Q),h5.draw(m0),eE(),++zZ===65){let W=65000/(J-BJ);if(zZ=0,BJ&&W<29&&h5.ratio>0.58)h5.ratio*=0.84,h5.resize();BJ=J}g9=requestAnimationFrame(_J)}async function JG(){try{let J=function(Q){if($7)return;if(J.last&&Q-J.last<40){requestAnimationFrame(J);return}J.last=Q,h5.title(Q*0.001,m0),requestAnimationFrame(J)};await Promise.all([h5.init(m0,_8,_Z),M2.prepare(_Z)]),window.addEventListener("resize",()=>{if(h5.resize(),!$7||L2)h5.draw(m0)}),requestAnimationFrame(J),CZ=!0,document.body.classList.add("ready"),$6("load").hidden=!0,$6("start").hidden=!1}catch(J){console.error(J),$6("load").textContent="Couldn’t load the scene. This game needs WebGL 2."}}JG();})();
