// Series Hình không gian – Tập 8 (Đố nhanh, nền bản vẽ kỹ thuật)
// Đổi đơn vị (dạng Luyện tập 2 tr.96): bồn d = 1 m, h = 1,6 m -> r = 0,5, V = 0,4π m³ ≈ 1,257 m³ = 1257 dm³ ≈ 1257 lít (π thật: 1256,6). Bẫy 1,26 lít (quên đổi), 5027 lít (lấy d làm r). Thử sức (Vận dụng tr.99, đống muối): h = 0,9, d = 1,6 -> V = 0,192π m³ ≈ 603 dm³ (bẫy 1810 quên 1/3, 2413 lấy d làm r).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 8",
 "title": "Đố nhanh: bồn chứa mấy lít?",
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
     "Bồn nước hình trụ",
     "đường kính đáy 1 m, cao 1,6 m"
    ]
   },
   "q": "Bồn chứa khoảng bao nhiêu lít?",
   "opts": [
    "1,26 lít",
    "1257 lít",
    "5027 lít"
   ],
   "ans": 1,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Bồn nước hình trụ đường kính đáy một mét, cao một phẩy sáu mét. Chứa khoảng bao nhiêu lít? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Bồn nước hình trụ",
     "đường kính đáy 1 m, cao 1,6 m"
    ]
   },
   "q": "Bồn chứa khoảng bao nhiêu lít?",
   "opts": [
    "1,26 lít",
    "1257 lít",
    "5027 lít"
   ],
   "ans": 1,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án B, khoảng một nghìn hai trăm năm mươi bảy lít! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Bồn nước hình trụ",
     "đường kính đáy 1 m, cao 1,6 m"
    ]
   },
   "q": "Bồn chứa khoảng bao nhiêu lít?",
   "opts": [
    "1,26 lít",
    "1257 lít",
    "5027 lít"
   ],
   "ans": 1,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "quên đổi ra lít"
    ],
    [
     0.36,
     2,
     "lấy d làm r"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "1 m³ = 1000 dm³",
     "1 dm³ = 1 lít",
     "tính xong rồi mới đổi"
    ]
   },
   "tts": "A quên đổi mét khối ra lít. C lấy đường kính làm bán kính. Nhớ: một mét khối bằng một nghìn đề xi mét khối, tức một nghìn lít."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "TÍNH V",
   "draw": [
    0.02,
    0.4
   ],
   "ld": "d = 1 m",
   "lr": "r = 0,5",
   "lh": "h = 1,6 m",
   "lines": [
    [
     0.5,
     "V = π · 0,5² · 1,6"
    ],
    [
     0.78,
     "   = 0,4π (m³)"
    ]
   ],
   "pad": 0.4,
   "say": "",
   "tts": "Bán kính không phẩy năm mét. Thể tích bằng pi nhân không phẩy năm bình phương nhân một phẩy sáu, bằng không phẩy bốn pi."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "ĐỔI ĐƠN VỊ",
   "draw": [
    -1,
    -1
   ],
   "ld": "d = 1 m",
   "lr": "r = 0,5",
   "lh": "h = 1,6 m",
   "hl": [
    0.02,
    "side"
   ],
   "lines": [
    [
     0.06,
     "V = 0,4π ≈ 1,257 m³"
    ],
    [
     0.4,
     "   = 1257 dm³"
    ],
    [
     0.68,
     "   ≈ 1257 lít"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Không phẩy bốn pi xấp xỉ một phẩy hai năm bảy mét khối. Nhân một nghìn, được khoảng một nghìn hai trăm năm mươi bảy lít."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "cone",
    "lines": [
     "Đống muối hình nón",
     "cao 0,9 m, đường kính đáy 1,6 m"
    ]
   },
   "q": "Khoảng bao nhiêu dm³ muối?",
   "opts": [
    "1810",
    "2413",
    "603"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, đống muối hình nón cao không phẩy chín mét, đường kính đáy một phẩy sáu mét. Khoảng bao nhiêu đề xi mét khối? Comment nhé!"
  }
 ]
};
