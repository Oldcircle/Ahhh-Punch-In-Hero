import { Language } from "./types";

export const TRANSLATIONS = {
  en: {
    title: "AHHH! PUNCH-IN HERO",
    brand: "CORP-O-MATIC 3000",
    punching: "PUNCHING IN...",
    sensor: "VOICE INTENSITY SENSOR",
    buttonInit: "INITIALIZE SYSTEM",
    buttonScream: "HOLD TO SCREAM",
    buttonScreamHint: "Maintain volume to push card in!",
    buttonRetry: "ACKNOWLEDGE & RETRY",
    hrTitle: "HR Notification",
    ratingLabel: "Rating",
    adjustmentLabel: "Adjustment",
    messages: {
      idle: "SYSTEM STANDBY. TOUCH TO START.",
      ready: "MIC CONNECTED. PRESS BUTTON.",
      tooQuiet: "TOO QUIET! SCREAM 'AHHH'!",
      louder: "LOUDER! ASSERT DOMINANCE!",
      processing: "PROCESSING...",
      success: "PUNCH IN ACCEPTED. HAVE A DAY.",
      failed: "ERROR: INSUFFICIENT PASSION.",
      uploading: "UPLOADING TO HR...",
      reviewReady: "PERFORMANCE REVIEW READY."
    },
    error: {
      mic: "Microphone access is required to scream at the machine!",
      api: "The boss is currently rebooting. You are lucky... for now."
    }
  },
  zh: {
    title: "啊啊打卡机",
    brand: "社畜打卡器 3000",
    punching: "正在打卡...",
    sensor: "音量强度传感器",
    buttonInit: "启动系统",
    buttonScream: "按住尖叫",
    buttonScreamHint: "保持音量把卡插进去！",
    buttonRetry: "确认并继续搬砖",
    hrTitle: "人事部通知",
    ratingLabel: "评级",
    adjustmentLabel: "薪资调整",
    messages: {
      idle: "系统待机。点击启动。",
      ready: "麦克风已连接。请按按钮。",
      tooQuiet: "太小声了！喊“啊”！",
      louder: "大声点！拿出气势！",
      processing: "处理中...",
      success: "打卡成功。搬砖愉快。",
      failed: "错误：激情不足。",
      uploading: "正在上传至人事部...",
      reviewReady: "绩效评估已生成。"
    },
    error: {
      mic: "需要麦克风权限才能对着机器尖叫！",
      api: "老板正在重启中。你走运了……暂时。"
    }
  }
};

export const getTranslation = (lang: Language) => TRANSLATIONS[lang];