// Nội dung trang chủ, đối chiếu với docs/REFERENCE.md và src/ của thư viện.
export const code = {
  script: `const scene = new Scene();
const solid = cube(2);

scene.play(create(solid, 2));
scene.play(orbit(120, 4));

await scene.render("cube.mp4");`,
  timeline: [
    { name: "create(solid, 2)", from: 0, to: 33 },
    { name: "orbit(120, 4)", from: 33, to: 100 },
  ],
  frame: `frameAt(3.0) → {
  camera: { … },
  nodes:  [ lines, meshes ],
  texts:  [ … ],
  captions: [ … ]
}`,
  ffmpeg: `PNG → ffmpeg
  -framerate 30
  -c:v libx264 -crf 18
  -pix_fmt yuv420p`,
};

const vi = {
  eyebrow: "Thư viện làm video bằng code",
  headline: "Từ vài dòng code đến một video.",
  intro: "openscene biến một script TypeScript thành file MP4. Cuộn xuống để xem nó làm điều đó ra sao.",
  scroll: "Cuộn xuống",
  how: "openscene hoạt động thế nào",
  steps: [
    ["Bạn viết script", "Mô tả cái gì xuất hiện, lúc nào và chuyển động ra sao. Không kéo thả."],
    ["Lên dòng thời gian", "Khi script chạy, chưa có gì được vẽ. Mỗi lệnh chỉ ghi lại việc gì xảy ra và vào lúc nào."],
    ["Dựng từng khung hình", "Với mỗi thời điểm, openscene đưa vật thể về trạng thái đầu, phát lại các chuyển động đã bắt đầu rồi tạo bản mô tả khung hình."],
    ["Chrome vẽ bằng three.js", "Chrome chạy ẩn vẽ đường nét, khối, ánh sáng và chữ, rồi trả về một ảnh PNG."],
    ["ffmpeg ghép thành MP4", "Ảnh được đẩy thẳng vào ffmpeg để mã hoá H.264. Nếu cảnh có âm thanh, tiếng được trộn vào sau cùng."],
  ],
  examples: "Ví dụ code",
  examplesNote: "Lấy từ thư mục examples của thư viện.",
  tryIt: "Chạy thử trên trình duyệt",
  modules: "Các module",
  modulesNote: "Dùng chung một dòng thời gian và một camera.",
  render: "Cách render",
  renderNote: "Xem thử nhanh trước, xuất video sau.",
  renders: [
    ["Xem một thời điểm", "Lưu đúng một khung hình thành ảnh PNG."],
    ["Xem nhiều thời điểm", "Gộp nhiều khung hình vào một ảnh để kiểm tra cả đoạn."],
    ["Xem trước không render", "Một file HTML có nút phát và thanh kéo, không có âm thanh."],
    ["Xuất video", "Mặc định 1280×720; dùng FULL_HD hoặc VERTICAL_FULL_HD cho 1080p và video dọc."],
    ["Video dài, chia đoạn", "Bị ngắt giữa chừng thì chạy lại sẽ làm tiếp. Đoạn không đổi được dùng lại."],
    ["Chạy song song", "Nhiều tiến trình chia nhau các đoạn, lần gọi cuối ghép lại."],
  ],
  facts: [
    "Khung hình chỉ phụ thuộc thời gian, nên xem trước giây nào cũng được.",
    "Đoạn hình đứng yên dùng lại ảnh cũ, không vẽ lại.",
    "Không có GPU vẫn render được, khoảng 0,3 giây mỗi khung hình 1080p.",
  ],
  end: "Xem thành quả hoặc bắt đầu viết cảnh đầu tiên.",
};

const en: typeof vi = {
  eyebrow: "A library for making videos with code",
  headline: "From a few lines of code to a video.",
  intro: "openscene turns a TypeScript script into an MP4 file. Scroll down to see how.",
  scroll: "Scroll",
  how: "How openscene works",
  steps: [
    ["You write a script", "Describe what appears, when and how it moves. No drag and drop."],
    ["A timeline is recorded", "Nothing is drawn while the script runs. Each command only records what happens and when."],
    ["Each frame is built", "For every moment, openscene resets the objects, replays the animations that have started and produces a description of the frame."],
    ["Chrome draws with three.js", "A headless Chrome draws lines, solids, light and text, then returns a PNG."],
    ["ffmpeg makes the MP4", "Pictures are streamed into ffmpeg and encoded as H.264. If the scene has sound, it is mixed in at the end."],
  ],
  examples: "Code examples",
  examplesNote: "Taken from the library's examples folder.",
  tryIt: "Run it in your browser",
  modules: "Modules",
  modulesNote: "They share one timeline and one camera.",
  render: "Rendering",
  renderNote: "Check quickly first, export the video last.",
  renders: [
    ["Check one moment", "Saves a single frame as a PNG picture."],
    ["Check many moments", "Puts several frames on one picture to review a whole part."],
    ["Preview without rendering", "One HTML file with play and a time slider, without sound."],
    ["Export the video", "1280×720 by default; use FULL_HD or VERTICAL_FULL_HD for 1080p and vertical video."],
    ["Long videos in parts", "After an interruption the same call carries on. Unchanged parts are reused."],
    ["Parallel rendering", "Several processes share the parts; a final call joins them."],
  ],
  facts: [
    "A frame depends only on its time, so any second can be previewed.",
    "Still sections reuse the previous picture instead of drawing it again.",
    "It renders without a GPU, at roughly 0.3 s per 1080p frame.",
  ],
  end: "Watch the results or start writing your first scene.",
};

export const home = { vi, en };

export const renderCalls = [
  'scene.snapshot(3, "frame.png")',
  'scene.contactSheet([0, 5, 10], "sheet.png")',
  'scene.exportPreview("preview.html")',
  'scene.render("video.mp4")',
  'scene.render(file, { partSeconds: 30 })',
  'scene.render(file, { partSeconds: 30, share: [0, 4] })',
];

export const modules = [
  { name: "core", vi: "Dòng thời gian, camera, chuyển động, hình và khối", en: "Timeline, camera, animation, shapes and solids", api: "Scene · create · orbit · cube" },
  { name: "math", vi: "Đồ thị, phương trình biến đổi, công thức LaTeX", en: "Graphs, animated equations, LaTeX", api: "equation · latex" },
  { name: "physics", vi: "Ném xiên, đạn đạo, con lắc, lò xo, va chạm", en: "Projectiles, ballistics, pendulums, springs, collisions", api: "projectile · pendulum · spring" },
  { name: "chemistry", vi: "Phân tử trong không gian", en: "Molecules in space", api: "water · methane" },
  { name: "biology", vi: "Chuỗi xoắn kép ADN", en: "The DNA double helix", api: "dna · hydrogenBonds" },
  { name: "astronomy", vi: "Không-thời gian, lỗ đen, thuyết tương đối", en: "Spacetime, black holes, relativity", api: "spacetime · relativity" },
  { name: "history", vi: "Bản đồ, đội quân, khí tài, đồng hồ thời gian", en: "Maps, crowds, vehicles, date clocks", api: "route · squad · dateClock" },
  { name: "characters", vi: "Nhân vật, đạo cụ, người que đánh nhau 3D", en: "Characters, props, 3D stick fights", api: "human · Fighter" },
  { name: "fx", vi: "Khói lửa, vụ nổ, hiệu ứng kiểu anime", en: "Smoke, fire, explosions, anime effects", api: "explosion · fireball · sparks" },
  { name: "audio", vi: "Âm thanh tổng hợp bằng code và trộn nhạc", en: "Synthesized sound and music mixing", api: "synthesize · addAudio" },
  { name: "render", vi: "Chrome, ffmpeg, ghép video và chia chương", en: "Chrome, ffmpeg, joining and chapters", api: "renderChapters · concatVideos" },
  { name: "brand", vi: "Logo đầu và cuối video theo nhận diện", en: "Intro and ending logo per the brand rules", api: "cornerLogo · brandOutro" },
];
