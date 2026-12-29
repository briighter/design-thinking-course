import { useState } from 'react'
import PHOTOS from '../data/photos.json'
import LOCAL from '../data/photos.local.json'
import { VIDEOS, embedUrl, thumbUrl, videoUrl } from '../data/videos.js'

export function photoSrc(id) {
  const p = PHOTOS[id]
  if (!p) return null
  return LOCAL[id] ? `./${LOCAL[id]}` : p.src
}

export function Credit({ id }) {
  const p = PHOTOS[id]
  if (!p) return null
  return (
    <>
      Photo: {p.author.replace(/\s*\(.*?\)\s*/g, ' ').trim()},{' '}
      <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a>, via{' '}
      <a href={p.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>.
    </>
  )
}

// A real photograph with its credit. If the image cannot load, the caption and credit still show.
export function Photo({ id, caption, ratio }) {
  const p = PHOTOS[id]
  const [failed, setFailed] = useState(false)
  if (!p) return <p className="callout watch">Missing photo: {id}</p>
  const portrait = p.h > p.w
  return (
    <figure style={portrait ? { maxWidth: 420 } : undefined}>
      {failed ? (
        <div className="photo fallback">
          <div>
            <p className="hand mb0">{p.alt}</p>
            <p className="small mb0"><a href={p.page} target="_blank" rel="noreferrer">View the photograph on Wikimedia Commons →</a></p>
          </div>
        </div>
      ) : (
        <div className="photo">
          <img src={photoSrc(id)} alt={p.alt} loading="lazy" width={p.w} height={p.h} style={ratio ? { aspectRatio: ratio, objectFit: 'cover' } : undefined} onError={() => setFailed(true)} />
        </div>
      )}
      <figcaption>{caption || p.alt} <Credit id={id} /></figcaption>
    </figure>
  )
}

// Click-to-load video: nothing is requested from YouTube or TED until the learner presses play.
export function Video({ id, note }) {
  const v = VIDEOS[id]
  const [on, setOn] = useState(false)
  if (!v) return <p className="callout watch">Missing video: {id}</p>
  const thumb = thumbUrl(v)
  return (
    <figure>
      <div className="video">
        <div className="frame">
          {on ? (
            <iframe src={embedUrl(v)} title={`${v.who}: ${v.title}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
          ) : (
            <button type="button" className="facade" style={thumb ? { backgroundImage: `url(${thumb})` } : undefined} onClick={() => setOn(true)} aria-label={`Play video: ${v.title}, ${v.who}`}>
              <span>
                <span className="play" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#1a1a2e" /></svg>
                </span>
                <span className="vt" style={{ display: 'block' }}>{v.title}</span>
                <span className="vs" style={{ display: 'block' }}>{v.who} · {v.where} · {v.len}</span>
              </span>
            </button>
          )}
        </div>
        <div className="meta">
          <p><strong>Watch for:</strong> {note || v.why}{' '}
            <a href={videoUrl(v)} target="_blank" rel="noreferrer">Open on {v.provider === 'ted' ? 'TED' : 'YouTube'} ↗</a>
          </p>
        </div>
      </div>
    </figure>
  )
}
