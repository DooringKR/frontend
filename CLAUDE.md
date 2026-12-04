# 픽토그램

- 선택지 그림의 원본은 공유 드라이브 「픽토그램/바로키친AS」다. 코드에는 이름만 둔다(`src/components/pictogram/names.ts`, 손으로 고치지 않는다).
- 작업을 시작할 때 `npm run pictogram:check` 를 돌린다. 「이름 바뀜」이 나오면 `npm run pictogram:types` 뒤 tsc 가 짚는 자리만 고친다. 같은 글자를 한꺼번에 바꾸지 않는다(주문 slug 와 겹치는 낱말이 있다).
- 그림 이름은 코드에서 통째로 쓴다. 조각을 이어 붙이면 사용 목록(main 푸시 때 `.github/workflows/pictogram-usage.yml`)이 못 찾는다.
