// Series Hình không gian – Tập 4 (Đố nhanh, nền bản vẽ kỹ thuật)
// Hình nón S_xq = πrl (bài 31 tr.99). r = 3, h = 4 -> l = 5 (Pythagore), S_xq = 15π. Bẫy 12π (dùng h), 24π (cộng đáy 9π). Thử sức: r = 5, h = 12 -> l = 13 -> 65π (bẫy 60π, 90π).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 4",
 "title": "Đố nhanh: diện tích hình nón",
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
     "bán kính đáy 3 cm, chiều cao 4 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "12π",
    "15π",
    "24π"
   ],
   "ans": 1,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Hình nón bán kính đáy ba xăng ti mét, cao bốn. Diện tích xung quanh là bao nhiêu? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cone",
    "lines": [
     "Hình nón",
     "bán kính đáy 3 cm, chiều cao 4 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "12π",
    "15π",
    "24π"
   ],
   "ans": 1,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án B, mười lăm pi xăng ti mét vuông! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cone",
    "lines": [
     "Hình nón",
     "bán kính đáy 3 cm, chiều cao 4 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "12π",
    "15π",
    "24π"
   ],
   "ans": 1,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "dùng h thay l"
    ],
    [
     0.36,
     2,
     "cộng thêm đáy"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Hình nón: S_{xq} = πrl",
     "l là đường sinh",
     "l² = r² + h²"
    ]
   },
   "tts": "A dùng chiều cao thay cho đường sinh. C cộng thêm đáy. Diện tích xung quanh hình nón bằng pi r l, l là đường sinh."
  },
  {
   "type": "solid",
   "shape": "cone",
   "step": "TÌM l",
   "draw": [
    0.02,
    0.45
   ],
   "lr": "r = 3",
   "lh": "h = 4",
   "ll": "l = ?",
   "hl": [
    0.5,
    "tri"
   ],
   "lines": [
    [
     0.58,
     "l² = 3² + 4² = 25"
    ],
    [
     0.82,
     "l = 5 cm"
    ]
   ],
   "tick": [
    0.95,
    1
   ],
   "pad": 0.4,
   "say": "",
   "tts": "Đề cho chiều cao, chưa có đường sinh. Trong tam giác vuông, l bình phương bằng chín cộng mười sáu, l bằng năm."
  },
  {
   "type": "solid",
   "shape": "cone",
   "step": "TÍNH S",
   "draw": [
    -1,
    -1
   ],
   "lr": "r = 3",
   "lh": "h = 4",
   "ll": "l = 5",
   "hl": [
    0.02,
    "side"
   ],
   "lines": [
    [
     0.1,
     "S_{xq} = πrl"
    ],
    [
     0.4,
     "   = π · 3 · 5"
    ],
    [
     0.68,
     "   = 15π (cm²)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Diện tích xung quanh bằng pi r l. Pi nhân ba nhân năm, bằng mười lăm pi xăng ti mét vuông."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "cone",
    "lines": [
     "Mái nhà hình nón",
     "bán kính đáy 5 m, cao 12 m"
    ]
   },
   "q": "Diện tích mái (m²)?",
   "opts": [
    "60π",
    "90π",
    "65π"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, mái nhà hình nón bán kính năm mét, cao mười hai mét. Diện tích mái là A, B hay C? Comment nhé!"
  }
 ]
};
