import React from 'react';

// A photograph that answers the pointer quietly: the picture settles in a
// little closer, the frame darkens at the foot and a label rises into place.
// Everything is CSS transforms and opacity, so it runs on the compositor.
export function Frame({src,alt,label='View',onClick,className=''}){
 return <button className={'frame '+className} aria-label={label+' '+alt} type="button" onClick={onClick}>
  <span className="shot"><img src={src} alt={alt} loading="lazy" decoding="async"/></span>
  <span className="tag micro" aria-hidden="true">{label}<svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11 11 3M5 3h6v6"/></svg></span>
 </button>
}
