chrome extension study

```
chrome-extenstion/
├── manifest.json
├── images/
|   ├── icon-16.png
|   ├── icon-32.png
|   ├── icon-48.png
|   └── icon-128.png
├── background.js
├── content.js
└── focus-mode.css
```

1. manifest.json
    - 필수 입력 항목
    1) manifest_version
    2) name
    3) version
2. 아이콘
    - 16x16 :	확장 프로그램 페이지 및 컨텍스트 메뉴의 favicon
    - 32x32 :	Windows 컴퓨터에는 이 크기가 필요한 경우가 많습니다.
    - 48x48 :	확장 프로그램 페이지에 표시됩니다.
    - 128x128 :	설치 시 및 Chrome 웹 스토어에 표시됩니다.
3. 콘텐츠 스크립트
    - matches: 콘텐츠 스크립트를 삽입할 사이트 식별
    - `<scheme>://<host><path>`
4. 백그라운드 스크립트
    - 서비스 워커