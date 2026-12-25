// Series Hình không gian – Tập 7 (Đố nhanh, nền bản vẽ kỹ thuật)
// Thể tích vật = thể tích nước dâng (dạng bài 10.28 tr.110). Bể d = 20 -> r = 10, dâng 2 cm -> V = π·10²·2 = 200π. Bẫy 800π (lấy d làm r), 40π (= 2πrh). Thử sức (dạng bài 10.14): 5 viên bi d = 2 -> R = 1 -> 5·4/3π = 20π/3 (bẫy 160π/3 lấy d làm R, 20π = 5·4πR²).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 7",
 "title": "Đố nhanh: hòn đá trong bể",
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
    "icon": "cyl",
    "lines": [
     "Bể cá hình trụ, đường kính đáy 20 cm",
     "thả hòn đá vào, nước dâng 2 cm"
    ]
   },
   "q": "Thể tích hòn đá (cm³)?",
   "opts": [
    "800π",
    "200π",
    "40π"
   ],
   "ans": 1,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Bể cá hình trụ đường kính đáy hai mươi xăng ti mét. Thả hòn đá vào, nước dâng hai xăng ti mét. Thể tích đá? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Bể cá hình trụ, đường kính đáy 20 cm",
     "thả hòn đá vào, nước dâng 2 cm"
    ]
   },
   "q": "Thể tích hòn đá (cm³)?",
   "opts": [
    "800π",
    "200π",
    "40π"
   ],
   "ans": 1,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án B, hai trăm pi xăng ti mét khối! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Bể cá hình trụ, đường kính đáy 20 cm",
     "thả hòn đá vào, nước dâng 2 cm"
    ]
   },
   "q": "Thể tích hòn đá (cm³)?",
   "opts": [
    "800π",
    "200π",
    "40π"
   ],
   "ans": 1,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "lấy d làm r"
    ],
    [
     0.36,
     2,
     "nhầm 2πrh"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Thể tích hòn đá",
     "= thể tích nước dâng lên",
     "V = πr² · (mực dâng)"
    ]
   },
   "tts": "A lấy đường kính làm bán kính. C nhầm sang hai pi r h. Thể tích hòn đá bằng thể tích phần nước dâng lên."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "NƯỚC DÂNG",
   "draw": [
    0.02,
    0.4
   ],
   "ld": "d = 20 cm",
   "lr": "r = 10",
   "hl": [
    0.5,
    "rise"
   ],
   "rise": [
    0.42,
    0.62
   ],
   "lrise": "dâng 2 cm",
   "pad": 0.4,
   "say": "",
   "tts": "Thả đá vào, nước dâng thêm hai xăng ti mét. Phần nước dâng là một hình trụ nhỏ, bán kính mười, cao hai."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "TÍNH V",
   "draw": [
    -1,
    -1
   ],
   "ld": "d = 20 cm",
   "lr": "r = 10",
   "hl": [
    -1,
    "rise"
   ],
   "rise": [
    0.42,
    0.62
   ],
   "lrise": "dâng 2 cm",
   "lines": [
    [
     0.1,
     "V = πr² · 2"
    ],
    [
     0.38,
     "   = π · 10² · 2"
    ],
    [
     0.66,
     "   = 200π (cm³)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Thể tích đá bằng pi r bình phương nhân hai. Pi nhân một trăm nhân hai, bằng hai trăm pi xăng ti mét khối."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "ball",
    "lines": [
     "5 viên bi đường kính 2 cm",
     "thả vào cốc đầy nước"
    ]
   },
   "q": "Lượng nước tràn ra (cm³)?",
   "opts": [
    "\\frac{160π}{3}",
    "20π",
    "\\frac{20π}{3}"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, thả năm viên bi đường kính hai xăng ti mét vào cốc đầy nước. Nước tràn ra là A, B hay C? Comment nhé!"
  }
 ]
};
