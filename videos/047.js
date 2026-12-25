// Series Hình không gian – Tập 5 (Đố nhanh, nền bản vẽ kỹ thuật)
// Hình cầu V = 4/3 πR³, S = 4πR² (bài 32 tr.104). d = 12 -> R = 6, V = 288π. Bẫy 2304π (lấy d làm R), 144π (= 4πR², diện tích mặt cầu). Thử sức: d = 30 -> R = 15 -> 4500π (bẫy 36000π, 900π).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 5",
 "title": "Đố nhanh: thể tích hình cầu",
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
     "Quả bóng hình cầu",
     "đường kính 12 cm"
    ]
   },
   "q": "Thể tích quả bóng (cm³)?",
   "opts": [
    "2304π",
    "144π",
    "288π"
   ],
   "ans": 2,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Quả bóng hình cầu đường kính mười hai xăng ti mét. Thể tích là bao nhiêu? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "ball",
    "lines": [
     "Quả bóng hình cầu",
     "đường kính 12 cm"
    ]
   },
   "q": "Thể tích quả bóng (cm³)?",
   "opts": [
    "2304π",
    "144π",
    "288π"
   ],
   "ans": 2,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án C, hai trăm tám mươi tám pi xăng ti mét khối! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "ball",
    "lines": [
     "Quả bóng hình cầu",
     "đường kính 12 cm"
    ]
   },
   "q": "Thể tích quả bóng (cm³)?",
   "opts": [
    "2304π",
    "144π",
    "288π"
   ],
   "ans": 2,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "lấy d làm R"
    ],
    [
     0.36,
     1,
     "là S mặt cầu"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Hình cầu: R = d : 2",
     "V = \\frac{4}{3}πR³",
     "S = 4πR²"
    ]
   },
   "tts": "A lấy đường kính làm bán kính. B là diện tích mặt cầu. Thể tích hình cầu bằng bốn phần ba pi R mũ ba."
  },
  {
   "type": "solid",
   "shape": "ball",
   "step": "VẼ HÌNH",
   "draw": [
    0.02,
    0.75
   ],
   "ld": "d = 12 cm",
   "lr": "R = 6",
   "pad": 0.4,
   "say": "",
   "tts": "Vẽ hình cầu ra. Đường kính mười hai, nên bán kính chỉ sáu xăng ti mét thôi."
  },
  {
   "type": "solid",
   "shape": "ball",
   "step": "TÍNH V",
   "draw": [
    -1,
    -1
   ],
   "ld": "d = 12 cm",
   "lr": "R = 6",
   "hl": [
    0.02,
    "surf"
   ],
   "lines": [
    [
     0.08,
     "V = \\frac{4}{3}πR³"
    ],
    [
     0.38,
     "   = \\frac{4}{3}π · 6³"
    ],
    [
     0.68,
     "   = 288π (cm³)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Bốn phần ba pi nhân sáu mũ ba, tức bốn phần ba pi nhân hai trăm mười sáu, bằng hai trăm tám mươi tám pi."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "ball",
    "lines": [
     "Quả bóng hình cầu",
     "đường kính 30 cm"
    ]
   },
   "q": "Thể tích quả bóng (cm³)?",
   "opts": [
    "36000π",
    "4500π",
    "900π"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, quả bóng đường kính ba mươi xăng ti mét. Thể tích là A, B hay C? Comment nhé!"
  }
 ]
};
