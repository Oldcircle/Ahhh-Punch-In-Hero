# Ahhh! Punch-In Hero | 啊啊打卡机 🗣️💥

![Status](https://img.shields.io/badge/Status-Operational-green) ![License](https://img.shields.io/badge/License-MIT-blue)

**[English]**  
A dystopian corporate stress-relief game. Use your voice to scream your way into the office. Powered by the **Gemini 2.5 Flash API** to generate sarcastic, multilingual performance reviews.

**[中文]**  
一个反乌托邦风格的职场解压小游戏。用你的尖叫声完成打卡。由 **Gemini 2.5 Flash API** 驱动，为你生成阴阳怪气的双语绩效评估。

---

## 🎮 How to Play / 玩法说明

| Step | Action (English) | Action (中文) |
| :--- | :--- | :--- |
| **1** | **Initialize** <br> Click the blue button to allow microphone access. | **启动系统** <br> 点击蓝色按钮授权麦克风权限。 |
| **2** | **Prepare** <br> Press and HOLD the red button. | **准备** <br> 按住红色的按钮不要松手。 |
| **3** | **SCREAM!** <br> Yell "AHHH!" loudly into the mic. Maintain volume to push the time card in. | **尖叫！** <br> 对着麦克风大喊“啊啊啊！”。保持音量把考勤卡插进机器。 |
| **4** | **Review** <br> The AI Boss judges your passion and gives you a bonus (or deduction). | **评估** <br> AI 老板会评判你的“工作激情”并决定是发奖金还是扣工资。 |

---

## 🤖 AI Features / AI 功能

This project uses **Google Gemini 2.5 Flash** (`gemini-2.5-flash`) to generate dynamic content:
本项目使用 **Google Gemini 2.5 Flash** 生成动态内容：

1.  **Audio Analysis**: The app calculates the volume (0-100) and duration of your scream locally.
2.  **Performance Review**: These stats are sent to Gemini.
3.  **Persona**: Gemini acts as a "Sarcastic Dystopian Boss".
4.  **Bilingual Generation**: Based on your selected language, Gemini generates cultural-specific slang (e.g., "Synergy" in English vs "内卷/Involuteness" in Chinese).

---

## 🛠 Tech Stack / 技术栈

*   **Frontend**: React 19, Tailwind CSS
*   **Language**: TypeScript
*   **Audio**: Web Audio API (Real-time frequency analysis)
*   **AI Model**: Google Gemini API via `@google/genai` SDK

---

## 🌍 Language Support / 语言支持

The app automatically detects your browser language. You can also toggle manually:
应用会自动检测浏览器语言。你也可以手动切换：

*   **🇺🇸 English**: Standard corporate satire.
*   **🇨🇳 中文**: Localized with Chinese internet slang (社畜, 摸鱼, etc.).

---

> *"The beatings will continue until morale improves."*
>
> *“在士气好转之前，毒打不会停止。”*