# 台北公車捷運即時地圖

單一檔案 `index.html`，瀏覽器直接呼叫交通部 TDX API，沒有後端。

- 公車：`/v2/Bus/RealTimeByFrequency/City/{Taipei,NewTaipei}`，車上 GPS，約每分鐘回報，依車牌去重，5 分鐘沒回報的車隱藏。
- 捷運：TDX 沒有列車 GPS。用 `/v2/Rail/Metro/LiveBoard/{TRTC,NTMC}` 的到站倒數（分鐘）配合 `S2STravelTime` 站間行駛秒數，把列車放在前一站與該站之間。分岔站附近、剛從起點站發車的車不顯示。
- 車站與站間時間（Station、S2STravelTime、StationOfLine）存在 localStorage，7 天更新一次。
- 金鑰（Client Id / Secret）存在使用者瀏覽器 localStorage，token 快取到過期。
- 有金鑰時每 30 秒自動更新，沒金鑰時只在按「更新」時讀。
- 地圖：MapLibre GL + OpenFreeMap Positron 樣式（OpenStreetMap 圖資，免金鑰），載入時改成深色配色。
- 車輛：自訂 WebGL 圖層，一次把起點/終點座標送進 GPU，補間動畫在著色器裡算，動畫期間 JS 不必每格重送資料。點擊用 CPU 找最近的車。
- 介面：頂部搜尋列、圖層切換、右下浮動按鈕、底部面板（電腦版在左側）。毛玻璃模糊拿掉了，因為它會讓地圖拖曳明顯變慢。
- 查詢：公車路線、車牌、捷運站名；選路線只顯示該路線並縮放到它，選車站顯示即時到站看板。
- 附近：用手機定位找直線距離最近的 8 輛公車和 2 個捷運站（含到站看板）。
- 3D：地圖傾斜、OpenStreetMap 建築高度立體化，公車和列車畫成依行進方向的立體方塊（刻意放大）。
