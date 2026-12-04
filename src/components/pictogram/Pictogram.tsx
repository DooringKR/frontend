import { createPictogram } from "dooring-design/pictogram";

import type { PictogramName } from "./names";

export type { PictogramName };

/**
 * 선택지 그림 — 원본은 공유 드라이브 「픽토그램/바로키친AS」(+공통)의 SVG 다(규칙은 폴더 맨 위 「00_작업 지침」).
 * 화면은 페이지를 열 때 어드민에서 그림을 받아 그린다. 드라이브에서 고친 그림은 배포 없이 2분 안에 바뀐다.
 * 이름은 names.ts(npm run pictogram:types 로 다시 쓴다). 드라이브에서 이름이 바뀌면 옛 이름도 그려지지만,
 * types 를 다시 돌리면 옛 이름을 쓰는 곳마다 tsc 오류가 나니 그 자리만 고친다. 3D 장면 원본은 드라이브 「원본/scenes.js」.
 * 크기는 style 로 준다 — shadcn Toggle·Button 의 [&_svg]:size-4 가 덮지 못한다.
 */
const Pictogram = createPictogram<PictogramName>({ project: "baro-as" });

export default Pictogram;
