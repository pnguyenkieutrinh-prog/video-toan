// Series Hình không gian – Tập 2 (Đố nhanh, nền bản vẽ kỹ thuật)
// Diện tích xung quanh hình trụ: S_xq = 2πrh (SGK tập 2 bài 31 tr.95, HĐ r = 5, h = 9). r = 5, h = 9 -> 90π. Bẫy 45π (quên 2), 140π (cộng 2 đáy = 90π + 50π). Thử sức: thùng không nắp r = 10, h = 20 -> 400π + 100π = 500π (bẫy 600π hai đáy, 400π quên đáy).
window.VIDEO = {
 "tag": "Series Hình không gian_Tập 2",
 "title": "Đố nhanh: diện tích hình trụ",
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
     "Hình trụ",
     "bán kính đáy 5 cm, cao 9 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "45π",
    "90π",
    "140π"
   ],
   "ans": 1,
   "count": [
    0.76,
    1.04
   ],
   "pad": 0.7,
   "say": "",
   "tts": "Đố nhanh! Hình trụ bán kính đáy năm xăng ti mét, cao chín. Diện tích xung quanh là bao nhiêu? Ba, hai, một!"
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Hình trụ",
     "bán kính đáy 5 cm, cao 9 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "45π",
    "90π",
    "140π"
   ],
   "ans": 1,
   "reveal": 0.02,
   "pad": 0.35,
   "say": "Ai chọn đúng?",
   "tts": "Đáp án B, chín mươi pi xăng ti mét vuông! Chọn hai đáp án còn lại là dính bẫy."
  },
  {
   "type": "quiz",
   "keep": true,
   "pre": true,
   "top": {
    "icon": "cyl",
    "lines": [
     "Hình trụ",
     "bán kính đáy 5 cm, cao 9 cm"
    ]
   },
   "q": "Diện tích xung quanh (cm²)?",
   "opts": [
    "45π",
    "90π",
    "140π"
   ],
   "ans": 1,
   "reveal": -1,
   "pad": 0.4,
   "say": "",
   "notes": [
    [
     0.04,
     0,
     "quên nhân 2"
    ],
    [
     0.36,
     2,
     "cộng thêm 2 đáy"
    ]
   ],
   "rule": {
    "t": 0.6,
    "lines": [
     "Mặt xung quanh trải ra",
     "là hình chữ nhật 2πr × h",
     "S_{xq} = 2πrh"
    ]
   },
   "tts": "A quên nhân hai. C cộng thêm hai đáy, thành diện tích toàn phần. Mặt xung quanh trải ra là một hình chữ nhật."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "TRẢI RA",
   "draw": [
    0.02,
    0.4
   ],
   "lr": "r = 5 cm",
   "lh": "h = 9 cm",
   "unroll": 0.45,
   "uw": "2πr = 10π",
   "uh": "cao 9",
   "pad": 0.4,
   "say": "",
   "tts": "Cắt dọc theo một đường sinh rồi trải ra, được hình chữ nhật. Chiều dài bằng chu vi đáy, mười pi, chiều rộng chín."
  },
  {
   "type": "solid",
   "shape": "cyl",
   "step": "TÍNH S",
   "draw": [
    -1,
    -1
   ],
   "lr": "r = 5 cm",
   "lh": "h = 9 cm",
   "unroll": -1,
   "uw": "2πr = 10π",
   "uh": "cao 9",
   "hl": [
    0.02,
    "side"
   ],
   "lines": [
    [
     0.1,
     "S_{xq} = 2πrh"
    ],
    [
     0.38,
     "   = 2π · 5 · 9"
    ],
    [
     0.66,
     "   = 90π (cm²)"
    ]
   ],
   "tick": [
    0.93,
    2
   ],
   "pad": 1.2,
   "say": "Chuẩn!",
   "sayAt": 0.97,
   "tts": "Diện tích xung quanh bằng hai pi r h. Hai pi nhân năm nhân chín, bằng chín mươi pi xăng ti mét vuông."
  },
  {
   "type": "quiz",
   "step": "THỬ SỨC",
   "top": {
    "icon": "cyl",
    "lines": [
     "Thùng hình trụ không nắp",
     "bán kính đáy 10 cm, cao 20 cm"
    ]
   },
   "q": "Diện tích tôn làm thùng (cm²)?",
   "opts": [
    "600π",
    "500π",
    "400π"
   ],
   "cta": {
    "t": 0.86,
    "s": "Comment đáp án nhé!"
   },
   "pad": 1.4,
   "say": "",
   "tts": "Thử sức, thùng hình trụ không nắp, bán kính mười, cao hai mươi. Cần bao nhiêu tôn? A, B hay C? Comment nhé!"
  }
 ]
};
