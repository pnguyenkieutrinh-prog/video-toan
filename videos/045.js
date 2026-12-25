// Series Hình không gian – Tập 3 (Đố nhanh, nền bản vẽ kỹ thuật)
// Hình nón V = 1/3 πr²h (bài 31 tr.99, VD l = 10, r = 6 -> h = 8, V = 96π). Bẫy 120π (lấy l làm h), 288π (quên 1/3). Thử sức (Luyện tập 4): l = 13, h = 12 -> r = 5, V = 100π (bẫy 300π, 65π = S_xq).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 3",
 "title": "Đố nhanh: thể tích hình nón",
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
    "icon": "cone",
    "lines": [
     "Hình nón",
     "đường sinh 10 cm, bán kính đáy 6 cm"
    ]
   },
   "q": "Thể tích hình nón (cm³)?",
   "opts": [
    "120π",
    "288π",
    "96π"
   ],
   "ans": 2,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Hình nón đường sinh mười xăng ti mét, bán kính đáy sáu. Thể tích là bao nhiêu? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cone",
    "lines": [
     "Hình nón",
     "đường sinh 10 cm, bán kính đáy 6 cm"
    ]
   },
   "q": "Thể tích hình nón (cm³)?",
   "opts": [
    "120π",
    "288π",
    "96π"
   ],
   "ans": 2,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án C, chín mươi sáu pi xăng ti mét khối! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cone",
    "lines": [
     "Hình nón",
     "đường sinh 10 cm, bán kính đáy 6 cm"
    ]
   },
   "q": "Thể tích hình nón (cm³)?",
   "opts": [
    "120π",
    "288π",
    "96π"
   ],
   "ans": 2,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "lấy l làm h"
    ],
    [
     0.36,
     1,
     "quên chia 3"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Hình nón: V = \\frac{1}{3}πr²h",
     "h là chiều cao,",
     "không phải đường sinh l"
    ]
   },
   "tts": "A lấy đường sinh làm chiều cao. B quên chia ba. Thể tích nón bằng một phần ba pi r bình phương h, h là chiều cao."
  },
  {
   "type": "solid",
   "shape": "cone",
   "step": "TÌM h",
   "draw": [
    0.02,
    0.45
   ],
   "lr": "r = 6",
   "ll": "l = 10",
   "lh": "h = ?",
   "hl": [
    0.5,
    "tri"
   ],
   "lines": [
    [
     0.58,
     "h² = 10² − 6² = 64"
    ],
    [
     0.82,
     "h = 8 cm"
    ]
   ],
   "tick": [
    0.95,
    1
   ],
   "pad": 0.4,
   "say": "",
   "tts": "Chiều cao, bán kính và đường sinh tạo thành tam giác vuông. h bình phương bằng một trăm trừ ba mươi sáu, h bằng tám."
  },
  {
   "type": "solid",
   "shape": "cone",
   "step": "TÍNH V",
   "draw": [
    -1,
    -1
   ],
   "lr": "r = 6",
   "ll": "l = 10",
   "lh": "h = 8",
   "hl": [
    -1,
    "tri"
   ],
   "lines": [
    [
     0.08,
     "V = \\frac{1}{3}πr²h"
    ],
    [
     0.38,
     "   = \\frac{1}{3}π · 6² · 8"
    ],
    [
     0.68,
     "   = 96π (cm³)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Thể tích bằng một phần ba pi r bình phương h. Một phần ba pi nhân ba mươi sáu nhân tám, bằng chín mươi sáu pi."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "cone",
    "lines": [
     "Hình nón",
     "đường sinh 13 cm, chiều cao 12 cm"
    ]
   },
   "q": "Thể tích hình nón (cm³)?",
   "opts": [
    "300π",
    "100π",
    "65π"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, hình nón đường sinh mười ba, cao mười hai. Thể tích là A, B hay C? Comment nhé!"
  }
 ]
};
