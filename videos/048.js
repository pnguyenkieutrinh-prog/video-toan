// Series Hình không gian – Tập 6 (Đố nhanh, nền bản vẽ kỹ thuật)
// Mặt cầu S = 4πR² (bài 32 tr.103–104: sơn mặt cầu bán kính R bằng sơn hình tròn bán kính 2R; VD R = 10 -> 400π). Bẫy 100π (πR², hình tròn lớn), 4000π/3 (thể tích). Thử sức: d = 10 -> R = 5 -> 100π (bẫy 400π, 25π).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 6",
 "title": "Đố nhanh: diện tích mặt cầu",
 "meta": {
  "theme": "blue",
  "ground": 860,
  "target": [
   38,
   65
  ]
 },
 "scenes": [
  {
   "type": "quiz",
   "pre": true,
   "top": {
    "icon": "ball",
    "lines": [
     "Mặt cầu",
     "bán kính 10 cm"
    ]
   },
   "q": "Diện tích mặt cầu (cm²)?",
   "opts": [
    "100π",
    "400π",
    "\\frac{4000π}{3}"
   ],
   "ans": 1,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Mặt cầu bán kính mười xăng ti mét. Diện tích mặt cầu là bao nhiêu? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "ball",
    "lines": [
     "Mặt cầu",
     "bán kính 10 cm"
    ]
   },
   "q": "Diện tích mặt cầu (cm²)?",
   "opts": [
    "100π",
    "400π",
    "\\frac{4000π}{3}"
   ],
   "ans": 1,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án B, bốn trăm pi xăng ti mét vuông! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "ball",
    "lines": [
     "Mặt cầu",
     "bán kính 10 cm"
    ]
   },
   "q": "Diện tích mặt cầu (cm²)?",
   "opts": [
    "100π",
    "400π",
    "\\frac{4000π}{3}"
   ],
   "ans": 1,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "là hình tròn lớn"
    ],
    [
     0.36,
     2,
     "là thể tích"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Mặt cầu: S = 4πR²",
     "gấp 4 lần diện tích",
     "hình tròn lớn πR²"
    ]
   },
   "tts": "A chỉ là diện tích hình tròn lớn. C là thể tích. Diện tích mặt cầu bằng bốn pi R bình phương, gấp bốn lần hình tròn lớn."
  },
  {
   "type": "solid",
   "shape": "ball",
   "step": "CẮT QUA TÂM",
   "draw": [
    0.02,
    0.5
   ],
   "lr": "R = 10",
   "hl": [
    0.55,
    "great"
   ],
   "lines": [
    [
     0.62,
     "Hình tròn lớn: πR² = 100π"
    ]
   ],
   "pad": 0.4,
   "say": "",
   "tts": "Cắt hình cầu qua tâm được hình tròn lớn, diện tích pi R bình phương, bằng một trăm pi."
  },
  {
   "type": "solid",
   "shape": "ball",
   "step": "TÍNH S",
   "draw": [
    -1,
    -1
   ],
   "lr": "R = 10",
   "hl": [
    0.02,
    "surf"
   ],
   "lines": [
    [
     0.1,
     "S = 4πR²"
    ],
    [
     0.38,
     "   = 4π · 10²"
    ],
    [
     0.66,
     "   = 400π (cm²)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Mặt cầu bằng bốn pi R bình phương. Bốn pi nhân một trăm, bằng bốn trăm pi xăng ti mét vuông."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "ball",
    "lines": [
     "Mặt cầu",
     "đường kính 10 cm"
    ]
   },
   "q": "Diện tích mặt cầu (cm²)?",
   "opts": [
    "400π",
    "25π",
    "100π"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, mặt cầu đường kính mười xăng ti mét. Diện tích là A, B hay C? Comment nhé!"
  }
 ]
};
