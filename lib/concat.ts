import { FFmpeg } from "@ffmpeg/ffmpeg";

export type Options = { width: number; height: number; fps: number; forceEncode: boolean };
export type Status = { label: string; ratio: number };
export type Result = { blob: Blob; reencoded: boolean };

type Stream = {
  codec_type: string;
  codec_name: string;
  profile?: string;
  pix_fmt?: string;
  width?: number;
  height?: number;
  r_frame_rate?: string;
  time_base?: string;
  sample_rate?: string;
  channels?: number;
};
type Info = { video: Stream; audio?: Stream; duration: number };

let ffmpeg: FFmpeg | null = null;
let logTail: string[] = [];
let onTime: ((seconds: number) => void) | null = null;

async function getFFmpeg() {
  if (ffmpeg?.loaded) return ffmpeg;
  const instance = new FFmpeg();
  ffmpeg = instance;
  instance.on("log", ({ message }) => {
    logTail = [...logTail.slice(-30), message];
    const m = message.match(/time=(\d+):(\d+):([\d.]+)/);
    if (m) onTime?.(+m[1] * 3600 + +m[2] * 60 + +m[3]);
  });
  const base = window.location.origin + "/ffmpeg";
  await instance.load({
    classWorkerURL: `${base}/lib/worker.js`,
    coreURL: `${base}/core/ffmpeg-core.js`,
    wasmURL: `${base}/core/ffmpeg-core.wasm`,
  });
  return instance;
}

export function cancel() {
  ffmpeg?.terminate();
  ffmpeg = null;
}

async function run(ff: FFmpeg, args: string[]) {
  const code = await ff.exec(args);
  if (code !== 0) {
    throw new Error(`FFmpeg lỗi (mã ${code}):\n${logTail.slice(-8).join("\n")}`);
  }
}

async function probe(ff: FFmpeg, path: string, name: string): Promise<Info> {
  await ff.ffprobe(["-v", "error", "-show_streams", "-show_format", "-of", "json", path, "-o", "probe.json"]);
  let data: { streams?: Stream[]; format?: { duration?: string } };
  try {
    data = JSON.parse((await ff.readFile("probe.json", "utf8")) as string);
    await ff.deleteFile("probe.json");
  } catch {
    throw new Error(`Không đọc được file "${name}".`);
  }
  const video = data.streams?.find((s) => s.codec_type === "video");
  if (!video) throw new Error(`"${name}" không có hình ảnh.`);
  return {
    video,
    audio: data.streams?.find((s) => s.codec_type === "audio"),
    duration: Number(data.format?.duration) || 0,
  };
}

/** Chỉ ghép thẳng (không encode lại) khi mọi clip cùng thông số và MP4 chứa được. */
function canCopy(infos: Info[]) {
  const key = ({ video: v, audio: a }: Info) =>
    [
      v.codec_name, v.profile, v.pix_fmt, v.width, v.height, v.r_frame_rate, v.time_base,
      a?.codec_name, a?.profile, a?.sample_rate, a?.channels,
    ].join("|");
  const { video, audio } = infos[0];
  return (
    ["h264", "hevc"].includes(video.codec_name) &&
    (!audio || ["aac", "mp3"].includes(audio.codec_name)) &&
    infos.every((i) => key(i) === key(infos[0]))
  );
}

function encodeArgs(input: string, info: Info, o: Options, output: string) {
  const filter =
    `scale=${o.width}:${o.height}:force_original_aspect_ratio=decrease,` +
    `pad=${o.width}:${o.height}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${o.fps},format=yuv420p`;
  // Clip không có tiếng được chèn một đoạn im lặng để các đoạn sau không lệch.
  const silence = info.audio ? [] : ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"];
  return [
    "-i", input, ...silence,
    "-map", "0:v:0", "-map", info.audio ? "0:a:0" : "1:a:0",
    "-vf", filter,
    // Bù hoặc cắt tiếng cho dài đúng bằng hình.
    "-af", "aresample=async=1:first_pts=0,apad", "-shortest",
    "-c:v", "libx264", "-preset", "ultrafast", "-crf", "20",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
    "-video_track_timescale", "90000",
    output,
  ];
}

export async function concatVideos(
  files: File[],
  options: Options,
  report: (s: Status) => void,
): Promise<Result> {
  report({ label: "Đang tải FFmpeg (lần đầu khoảng 30 MB)…", ratio: 0 });
  const ff = await getFFmpeg();
  const temps: string[] = [];

  // WORKERFS đọc thẳng file trên máy, không chép cả file vào bộ nhớ.
  await ff.createDir("/in");
  const names = files.map((f, i) => `${i}${f.name.match(/\.\w+$/)?.[0] ?? ".mp4"}`);
  await ff.mount("WORKERFS" as never, { files: files.map((f, i) => new File([f], names[i])) }, "/in");

  try {
    const infos: Info[] = [];
    for (let i = 0; i < files.length; i++) {
      report({ label: `Đang đọc clip ${i + 1}/${files.length}…`, ratio: 0 });
      infos.push(await probe(ff, `/in/${names[i]}`, files[i].name));
    }

    const total = infos.reduce((sum, i) => sum + i.duration, 0) || 1;
    const reencoded = options.forceEncode || !canCopy(infos);
    let parts = names.map((n) => `/in/${n}`);

    if (reencoded) {
      parts = [];
      let done = 0;
      for (let i = 0; i < files.length; i++) {
        const label = `Đang chuẩn hoá clip ${i + 1}/${files.length}…`;
        const at = (t: number) => ({ label, ratio: Math.min((done + t) / total, 0.99) });
        report(at(0));
        onTime = (t) => report(at(Math.min(t, infos[i].duration)));
        const out = `part${i}.mp4`;
        temps.push(out);
        await run(ff, encodeArgs(`/in/${names[i]}`, infos[i], options, out));
        parts.push(out);
        done += infos[i].duration;
      }
    }

    onTime = null;
    report({ label: "Đang ghép…", ratio: 0.99 });
    temps.push("list.txt", "output.mp4");
    await ff.writeFile("list.txt", parts.map((p) => `file '${p}'`).join("\n"));
    await run(ff, [
      "-f", "concat", "-safe", "0", "-i", "list.txt",
      "-map", "0:v:0", "-map", "0:a:0?",
      "-c", "copy", "-movflags", "+faststart", "output.mp4",
    ]);

    const data = (await ff.readFile("output.mp4")) as Uint8Array<ArrayBuffer>;
    return { blob: new Blob([data], { type: "video/mp4" }), reencoded };
  } finally {
    onTime = null;
    // Nếu người dùng đã bấm Huỷ thì worker không còn, bỏ qua lỗi dọn dẹp.
    for (const t of temps) await ff.deleteFile(t).catch(() => {});
    await ff.unmount("/in").catch(() => {});
    await ff.deleteDir("/in").catch(() => {});
  }
}
