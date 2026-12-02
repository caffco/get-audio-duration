# Duration profile fixtures

Each file contains one second of black video and two seconds of a 440 Hz tone. Generate the inputs with FFmpeg's `color=s=32x32:r=10:d=1` and `sine=frequency=440:sample_rate=48000:duration=2` lavfi sources. Encode WebM and Matroska with `-c:v libvpx -c:a libopus` and MP4 with `-c:v mpeg4 -c:a aac -movflags +faststart`. Both inputs are generated locally and require no source media.

WebM and Matroska report 2.008 seconds for the Opus audio and presentation. The MP4 presentation is 2 seconds and music-metadata reads one extra 1024-sample AAC frame from the media timeline.
