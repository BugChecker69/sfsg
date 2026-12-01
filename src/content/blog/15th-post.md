---
title: '市販オーディオグラス×Gemini Live APIで専用Androidアプリを自作してみた！'
description: 'GoogleとSamsungによるAndroid XR搭載スマートグラスの日本正式リリースが待ちきれず、市販のオーディオグラス（Sunblazer）とGemini Live APIを連携させるAndroidアプリを自作した記録。'
pubDate: 'Dec 1 2026'
heroImage: '/sfsg/blog-featured-photos/featured-GeminiGlassMVP.webp'
---

I-BO（アイボー）です。

**GoogleとSamsungが共同開発したAndroid XR搭載のオーディオグラス型スマートグラス**、日本での正式リリースが本当に待ちきれません。

「正式発売を待つ間に、手元の環境で同じような体験を先取りできないか？」と思い立ち、市販のBluetoothオーディオグラス「Sunblazer（端末認識名：`oho sunshine`）」と **Gemini Multimodal Live API** を直接つなぐカスタムAndroidアプリを自作してみました。

---

### 正直、このアプリ自体に「市場価値」はありません

最初にハッキリさせておくと、**この開発プロダクトそのものに市場価値はありません**。

というのも、普通に市販のBluetoothオーディオグラス（マイク・スピーカー内蔵）をスマホに接続し、公式の **Geminiアプリ（Gemini Live）** を立ち上げて話しかければ、APIの従量課金すら発生せずに同じことができてしまうからです。わざわざAPIキーを発行して従量課金のリスクを負いながら自作アプリを作る合理性は、ビジネス視点で見ればゼロです。

それでも今回あえて開発に踏み切ったのは、**「Androidアプリ開発を始めるための絶好のトリガー（きっかけ）」** にしたかったからです。教科書通りのサンプルアプリを作るよりも、「自分が今すぐ使いたいガジェット連携ツール」をゴールに設定した方が、圧倒的に楽しく手を動かせます。

---

### 構築したシステムと開発環境

- **オーディオグラス**：Sunblazer（Bluetooth 5.3 / 認識名：`oho sunshine`）
- **ターゲット実機**：Google Pixel 8a
- **開発環境**：Panasonic CF-RZ6 / Android Studio（Kotlin）
- **使用API**：Gemini Multimodal Live API（WebSocket双方向通信 / `gemini-2.5-flash-native-audio-latest`）

---

### 実装のポイントとハマった箇所

1. **Bluetoothグラスへの音声ルーティング強制**  
   スマホ本体ではなくグラス側のマイクとスピーカーを確実に使わせるため、`AudioManager` で `MODE_IN_COMMUNICATION` と `setCommunicationDevice()` を指定し、16kHz PCM入力・24kHz PCM出力の音声経路をグラスへ固定しました。

2. **Live APIのWebSocket接続と仕様適合**  
   最初は既存プロジェクトのAPIキーを流用して強制切断されたり、旧仕様のJSONペイロードで弾かれたりと手こずりましたが、AI Studioで専用キーを発行し、`v1beta` エンドポイントおよび現行の `realtimeInput.audio` 形式へ合わせたことで疎通に成功しました。

3. **実機（Pixel 8a）での音声対話テスト完了**  
   ビルドしたアプリをPixel 8aにインストールして起動すると、ログに `BTルーティング(oho sunshine): true` と `WebSocket接続完了` が表示され、グラス越しにハンズフリーでGeminiとリアルタイムに会話できる状態まで到達しました。

---

### 今後の展望（実用化に向けたステップ）

現在はまだ「スマホの画面を点灯させたままテストするMVP（最小実用製品）」の段階です。今後はスマホをポケットに入れたままグラス単体で運用できるよう、以下の機能を追加していく予定です。

- **バックグラウンド常駐化（Foreground Service）**：画面ロック中も通信と録音が途切れないようにする
- **グラス物理ボタンの単体制御**：スマホに触れず、グラス側のボタン操作だけで会話の開始・停止をトグル切り替え
- **ビープ音による音声フィードバック**：画面を見なくても接続・切断がわかるよう電子音（`ToneGenerator`）を実装

「市場価値ゼロ」の自己満足プロジェクトから始まりましたが、Androidの音声制御や非同期通信、WebSocketの実装を一気に経験できたことで、Androidアプリ開発の面白さにすっかりハマっています。本命のAndroid XRグラスが日本に上陸する日まで、この自作環境をさらに育てていこうと思います。