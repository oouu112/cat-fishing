# 고양이와 낚시

켜 두면 알아서 낚시하는 픽셀 아트 방치 게임이에요.

**[게임 하러 가기](https://oouu112.github.io/cat-fishing/)**

![산꼭대기 못과 벚꽃, 그 뒤로 보이는 후지산](game/art/first-valley.webp)

## 위젯으로 띄우기

1. PC의 크롬이나 엣지로 [게임](https://oouu112.github.io/cat-fishing/)을 열어요.
2. '띄우기'를 누르면 화면 구석에 작은 창이 떠요. 다른 창들 위에 늘 떠 있고, 작은 창에서 바로 눌러 낚을 수도 있어요.
3. 게임을 연 탭은 닫지 말고 그대로 두세요. 닫으면 작은 창도 같이 닫혀요.

기록은 쓰는 브라우저에 저장돼요. 다른 곳으로 옮기려면 '기록 복사하기'를 누르고, 옮길 게임에서 Ctrl+V를 누르세요.

## 폴더

| 자리 | 내용 |
| --- | --- |
| `game` | 게임의 원본 코드와 그림, 소리 |
| `build` | 올릴 판을 만드는 스크립트 (`./build/build.sh`) |
| `gh-pages` 가지 | 위 주소에서 열리는 판. 직접 고치지 않고 `build`로 만들어요 |

## 가져다 쓴 것

| 이름 | 쓴 곳 | 이용 조건 |
| --- | --- | --- |
| [three.js](https://threejs.org) | 3D 그리기 | MIT |
| [noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine) | 픽셀 화면, 하늘과 물, 음악과 자연의 소리 | MIT |
| [Galmuri](https://github.com/quiple/galmuri) | 글꼴 | SIL OFL 1.1 |
| [BarramundiFish](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/BarramundiFish) (Microsoft, Khronos glTF Sample Assets) | 물고기 비늘의 결 | CC0 |
| [Great Horned Owl Duet](https://freesound.org/people/felix.blume/sounds/612651/) (felix.blume) | 부엉이 울음 | CC0 |

이용 조건의 온전한 글은 `game/vendor`와 `game/sound`의 LICENSE.txt에 있어요.
