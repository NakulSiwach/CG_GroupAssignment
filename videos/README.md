# Videos Directory

This directory should contain the demo video for A4 submission.

## Required Video

### A4 - Animation Demo (1 video)

**Filename**: `A4_RubeGoldberg_Demo.mp4`

**Content Requirements**:
1. ✅ Complete animation sequence (all 6 steps)
2. ✅ Marble rolling down ramp
3. ✅ Collision with second ball
4. ✅ Domino fall sequence
5. ✅ Seesaw tilt and ball launch
6. ✅ Final target impact

**Duration**: 15-25 seconds

**Additional Demonstrations** (Optional but recommended):
- Camera mode switching (Orbital ↔ Follow)
- Light toggles (show different lighting)
- Animation reset
- Multiple runs showing consistency

## Recording Instructions

### Option 1: OBS Studio (Recommended - Free)

1. **Download OBS**: https://obsproject.com/
2. **Setup**:
   - Sources → Add → Display Capture (for full screen)
   - Or Window Capture (for just browser)
3. **Settings**:
   - Output → Recording Quality: High Quality
   - Video → Base Resolution: 1920x1080
   - Video → FPS: 60
4. **Record**:
   - Click "Start Recording"
   - Run your animation
   - Click "Stop Recording"

### Option 2: Windows Game Bar

1. **Open Game Bar**: Press `Win + G`
2. **Select Window**: Make sure browser is focused
3. **Record**: Click the record button (or `Win + Alt + R`)
4. **Stop**: Press `Win + Alt + R` again
5. **Find Video**: Check `C:\Users\[Username]\Videos\Captures`

### Option 3: Browser Extensions

**Loom** (Free for basic):
- Install from Chrome Web Store
- Click extension icon
- Choose "Record Tab"
- Start recording

**Screencastify**:
- Similar to Loom
- Free tier available

## Video Format Specifications

- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080 (1080p)
- **Frame Rate**: 30 or 60 fps
- **Bitrate**: 8-12 Mbps
- **File Size**: < 50MB (compress if larger)

## Video Editing (Optional)

If you want to edit your video:

**Free Tools**:
- **DaVinci Resolve** (Professional, free)
- **OpenShot** (Simple, free)
- **Windows Video Editor** (Built-in)

**Edit Tasks**:
- Trim beginning/end
- Add text overlays (e.g., "Step 1: Marble Roll")
- Speed up slow parts (optional)
- Add title card (optional)

## Compression (if file is too large)

Use **HandBrake** (free):
1. Download: https://handbrake.fr/
2. Open your video
3. Preset: "Fast 1080p30"
4. Start Encode

Or **FFmpeg** (command line):
```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -c:a aac -b:a 128k output.mp4
```

## Submission Checklist

Before submitting, verify:
- [ ] Video plays without errors
- [ ] Audio is clear (if included)
- [ ] All 6 animation steps are visible
- [ ] Resolution is adequate (1080p preferred)
- [ ] File size is reasonable (< 50MB)
- [ ] Format is MP4

## Video Storyboard (Suggested)

**0:00-0:03** - Show initial scene setup
**0:03-0:05** - Trigger marble starts rolling
**0:05-0:08** - Marble hits ball, ball rolls to dominoes
**0:08-0:12** - Dominoes fall in sequence
**0:12-0:15** - Seesaw tilts, launches blue ball
**0:15-0:18** - Ball flies and hits target
**0:18-0:20** - Show target reaction (glowing)
**0:20-0:25** - (Optional) Show camera modes, reset, re-run

## Pro Tips

1. **Practice First**: Run animation a few times before recording
2. **Clean Background**: Close unnecessary windows/tabs
3. **Stable Frame Rate**: Close other applications
4. **Commentary**: You can add voiceover explaining features (optional)
5. **Multiple Takes**: Record 2-3 times, pick the best

## Submission Format

Submit as:
- Single MP4 file: `A4_RubeGoldberg_Demo.mp4`
- Or upload to YouTube/Google Drive and submit link
- Include in LMS submission along with code

---

**Note**: The video demo will be used during the live demo session on December 9, 2025.
