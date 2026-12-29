const recordings = document.querySelectorAll('.recording video')
for (const video of recordings) {
  const watch = video.nextElementSibling
  video.controls = false
  watch.hidden = false
  watch.addEventListener('click', async () => {
    video.controls = true
    watch.hidden = true
    video.focus({preventScroll:true})
    try {
      await video.play()
    } catch (error) {
      if (error.name === 'NotSupportedError') {
        const link = document.createElement('a')
        link.href = video.src
        link.className = 'repo'
        link.textContent = 'Download the MP4'
        link.download = ''
        video.parentElement.after(link)
      }
    }
  })
  video.addEventListener('play', () => {
    for (const other of recordings) if (other !== video) other.pause()
  })
}
