# AI 繪圖模型比較：同一段提示詞，6 個模型，1080 張圖

180 段 AI 提示詞一字不差交給 6 個 AI 繪圖模型各畫一張，附每張價格，速度與成功率（GMI Cloud API 實測）。所有圖可以在 **[AI 提示詞圖鑑 prompt.aieo.tw](https://prompt.aieo.tw/)** 並排，矩陣，左右對照或用放大鏡比較。

模型：GPT Image 2.6 Sunburst，GPT Image 2.6 Flare，Gemini 2.5 Flash Image，Nano Banana 3，HunyuanImage 3.5，Luma Uni-1.1。

[English](README.md)

## 模型，價格與速度

2026-12-30 在 GMI Cloud 實測，速度是送出請求到拿到圖的秒數中位數，包含排隊時間。

| 模型 | 廠商 | GMI Cloud 模型 ID | 每張美元 | 速度中位數（秒） | 成功率 |
|---|---|---|---|---|---|
| [GPT Image 2.6 Sunburst](https://prompt.aieo.tw/models/gpt-image-2-6-sunburst/) | OpenAI | `gpt-image-2.6-sunburst-generate` | 0.034 | 25 | 100% |
| [Gemini 2.5 Flash Image](https://prompt.aieo.tw/models/gemini-2-5-flash-image/) | Google | `gemini-2.5-flash-image` | 0.0387 | 6 | 100% |
| [Nano Banana 3](https://prompt.aieo.tw/models/nano-banana-3/) | Google | `gemini-nano-banana-3` | 0.041 | 16 | 99% |
| [GPT Image 2.6 Flare](https://prompt.aieo.tw/models/gpt-image-2-6-flare/) | OpenAI | `gpt-image-2.6-flare-generate` | 0.034 | 14 | 100% |
| [HunyuanImage 3.5](https://prompt.aieo.tw/models/hunyuan-image-3-5/) | Tencent | `hy-image-v3.5-preview` | 0.024 | 18 | 100% |
| [Luma Uni-1.1](https://prompt.aieo.tw/models/luma-uni-1-1/) | Luma | `luma-uni-1.1` | 0.0404 | 46.5 | 98% |

GPT Image 2.6 按 token 計費，畫質與尺寸會影響每張價格，表中是本專案的設定（medium 畫質，1536x864），最新價格以 [GMI Cloud Model Hub](https://console.gmicloud.ai/user-console/ie/model-hub) 為準。

Hugging Face 上也有同一份資料：[hanslin/ai-image-model-comparison](https://huggingface.co/datasets/hanslin/ai-image-model-comparison)

## 資料內容

| 檔案 | 內容 |
|---|---|
| [`data/prompts.csv`](data/prompts.csv) | 180 段提示詞：分類，中英文名稱，提示詞，實際送給每個模型的完整文字，網站頁面 |
| [`data/images.csv`](data/images.csv) | 1080 列，每段提示詞每個模型一列，附原圖與縮圖網址 |
| [`data/models.json`](data/models.json) | 模型 ID，各模型的尺寸參數，價格，速度中位數與成功率 |
| [`scripts/gmi.mjs`](scripts/gmi.mjs) | 送出圖片請求到 GMI Cloud 排隊網址，等結果再下載（Node 18 以上） |
| [`scripts/compare.mjs`](scripts/compare.mjs) | 同一段提示詞一次送給 6 個模型 |
| [`scripts/text.py`](scripts/text.py) | 用 OpenAI 相容端點呼叫文字模型 |

## 怎麼生成的

- 每段提示詞原封不動送進每個模型，前後加上 `Generate an image of: <提示詞>. No text, no captions, no watermark, no logos.`，少數幾段多加一句補充說明。
- 比例全部 16:9。每家的尺寸參數名稱不同：GPT Image 用 `size` 指定像素，Nano Banana，Gemini，Luma 用 `aspect_ratio`，混元用 `size`，實際參數在 `data/models.json`。
- 生成後不修圖，失敗就用同一段文字重送。
- 提示詞裡的人物都寫清楚性別，年紀，髮型，衣服，不留給模型猜。

## 自己跑一次

```bash
export GMI_API_KEY="貼上你的金鑰"
node scripts/compare.mjs
```

有截圖的完整步驟：[GMI Cloud API 新手教學](https://prompt.aieo.tw/guide/gmi-api/)。

## 網站其他內容

- [6 個模型差在哪裡](https://prompt.aieo.tw/models/)：官方特色與實測觀察
- [3D 片場](https://prompt.aieo.tw/studio/)：在迪化街拖動攝影機學景別，角度，焦段，附對應提示詞

## 授權

- 提示詞，資料與圖片：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)，引用請註明「AI 提示詞圖鑑 prompt.aieo.tw」並附連結。
- `scripts/` 裡的程式：MIT。
- 圖片由上列模型生成，商業使用前請看各家服務條款。

製作：[林思翰](https://www.techhanlin.tw/about/)
