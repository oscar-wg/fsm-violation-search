<p align="center">
  <a href="https://oscarwong.servehttp.com/iJerky/" target="_blank">
    <img width="150" src="https://github.com/Oscar-Wg/fsm-violation-search/blob/master/static/ijerky_logo.png">
  </a>
</p>

<p align="center">iJerky 澳門交通違例查詢APP</p>

<p align="center">
  <a href="https://nodejs.org">
    <img src="https://github.com/Oscar-Wg/fsm-violation-search/blob/master/readme_lang.svg" alt="Language">
  </a>
  <a href="http://kamfu.net">
    <img src="https://github.com/Oscar-Wg/fsm-violation-search/blob/master/readme_author.svg" alt="Author">
  </a>
</p>

非官方澳門交通事務局（FSM）交通違例查詢工具。後端按原有流程向 FSM 網站查詢，前端使用 Vue 3，介面維持原本的 Vue-Material 風格與繁體中文。

正式環境入口維持 `https://oscarwong.servehttp.com/iJerky/`。前端資源使用 `/iJerky/` 公開路徑，API 路徑維持 `/api/iJerky`。

## 需求

- Node.js 22 LTS 或更新版本（建議使用目前的 Active LTS）
- npm 10+

## 安裝

```bash
git clone https://github.com/oscar-wg/fsm-violation-search.git
cd fsm-violation-search
npm install
```

## 本機開發

前端與後端分開啟動。

啟動 API（預設 `127.0.0.1:9002`）：

```bash
npm run startapi
```

啟動前端開發伺服器（預設 `http://localhost:9001/iJerky`）：

```bash
npm run dev
```

開發伺服器會把 `/api/iJerky` 代理到 `http://127.0.0.1:9002`。

## 正式建置與靜態服務

```bash
npm run build
npm run startapi
npm run server
```

- `npm run build` 會輸出到 `dist/`，並把可部署檔案放到 `dist/iJerky/`。`dist/index.html` 會一併產生，方便沿用舊的靜態根目錄。
- `npm run server` 在 `127.0.0.1:9001` 提供建置後的前端，並支援 `/iJerky` history 路由。
- API 仍監聽 `127.0.0.1:9002`，路由為 `GET /api/iJerky/jerkySearch`。

查詢參數維持不變：

```text
/api/iJerky/jerkySearch?plate_number=車牌&vin=車身編號後四碼&category=L
```

`category` 沿用原本代碼：`L` 為汽車，`C` 為摩托車。

## 建議的 nginx 對應

```nginx
location /iJerky/ {
  alias /path/to/fsm-violation-search/dist/iJerky/;
  try_files $uri $uri/ /iJerky/index.html;
}

location /api/iJerky/ {
  proxy_pass http://127.0.0.1:9002/api/iJerky/;
}
```

若現有設定是把網站根目錄指到 `dist/`，請確認 `/iJerky/` 能讀到 `dist/iJerky/` 內的建置檔。

## 測試

```bash
npm test
```

測試只檢查 API 契約與參數處理，不會向 FSM 網站發出查詢。

## Credits and Thanks

* Thanks to the [Vue-Material](https://github.com/vuematerial/vue-material) author for the original UI styling, which this Vue 3 version continues to follow.
* Thanks to the [FSM](https://www.fsm.gov.mo/webticket/default.aspx) of Macau for providing the public enquiry pages.
