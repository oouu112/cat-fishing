// 게임이 쓰는 그림과 소리의 주소, 그리고 어디에서 켜졌는지.
//  링크      클로드 사이트 안에 들어 있는 화면. 파일은 옆에 놓여 있다.
//  위젯 파일  내려받은 HTML 한 장. 그 안에 모두 담겨 있다 (takeout.js).
//  홈페이지  깃허브에 올린 주소로 바로 연 것. window.__web 에 판 번호가 적혀 있고, 파일을 부를 때 붙여서 새 판이 나오면 새로 받게 한다.
const inside = globalThis.__pack || null, web = globalThis.__web || '';
/** 위젯 파일로 열었는가. __app 은 클로드 앱에 설치하는 판으로, 자잘한 그림만 한데 묶어 온 링크다 (widgetapp.sh) */
export const packed = !!inside && !globalThis.__app;
/** 제 창을 띄울 수 있는 화면인가 (위젯 파일이거나 홈페이지). 링크는 다른 사이트 안이라 아니다 */
export const own = packed || !!web;
export const file = (path) => inside?.[path] || new URL(path + (web && `?v=${web}`), document.baseURI).href;
