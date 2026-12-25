# 台北公車捷運即時地圖

單一檔案 `index.html`，瀏覽器直接呼叫交通部 TDX API，沒有後端。

- 公車：`/v2/Bus/RealTimeByFrequency/City/{Taipei,NewTaipei}`，車上 GPS，約每分鐘回報，依車牌去重，5 分鐘沒回報的車隱藏。
- 捷運：TDX 沒有列車 GPS。用 `/v2/Rail/Metro/LiveBoard/{TRTC,NTMC}` 的到站倒數（分鐘）配合 `S2STravelTime` 站間行駛秒數，把列車放在前一站與該站之間。分岔站附近、剛從起點站發車的車不顯示。
- 車站與站間時間（Station、S2STravelTime、StationOfLine）存在 localStorage，7 天更新一次。
- 金鑰（Client Id / Secret）存在使用者瀏覽器 localStorage，token 快取到過期。
- 有金鑰時每 30 秒自動更新，沒金鑰時只在按「更新」時讀。
- 底圖：CARTO + OpenStreetMap。
