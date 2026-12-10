import React from "react";

function toEmbedUrl(url) {
  if (url.includes("/embed/")) return url;
  const short = url.match(/youtu\.be\/([^?&]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  const watch = url.match(/[?&]v=([^?&]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  return url;
}

function toWatchUrl(url) {
  const embed = url.match(/\/embed\/([^?&]+)/);
  if (embed) return `https://www.youtube.com/watch?v=${embed[1]}`;
  const short = url.match(/youtu\.be\/([^?&]+)/);
  if (short) return `https://www.youtube.com/watch?v=${short[1]}`;
  return url;
}

const Videos = ({
  videos,
  title = "Watch & understand the process",
  subtitle = "Short, practical videos—mentorship overview, France visa guide, and Masters in France.",
}) => {
  const primary = "#364bc5";
  return (
    <div className="mt-10 sm:mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500">
            Videos
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-gray-900">
            {title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div
          className="hidden md:flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium border"
          style={{
            borderColor: `${primary}22`,
            backgroundColor: `${primary}08`,
            color: primary,
          }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: primary }}
          />
          YouTube
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((v) => (
          <div
            key={v.title}
            className="rounded-3xl border border-gray-200 bg-white overflow-hidden"
          >
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-900">{v.title}</p>
              <p className="mt-1 text-xs text-gray-500">
                Career Abroad Mentors
              </p>
            </div>

            <div className="px-4 pb-4">
              <div className="aspect-video rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
                <iframe
                  className="w-full h-full"
                  src={toEmbedUrl(v.url)}
                  title={v.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="px-4 pb-5">
              <a
                href={toWatchUrl(v.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-2xl px-4 py-3 text-center text-sm font-semibold text-white"
                style={{ backgroundColor: primary }}
              >
                Open on YouTube
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
