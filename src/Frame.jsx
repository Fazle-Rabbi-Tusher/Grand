import React from 'react';

// A photograph that opens something. On hover it settles 3% closer inside its
// frame and the gold rim lights; nothing covers it and nothing slides over it.
export function Frame({src,alt,label='View',onClick,className=''}){
 return <button className={'frame '+className} aria-label={label+' '+alt} type="button" onClick={onClick}>
  <span className="shot"><img src={src} alt={alt} loading="lazy" decoding="async"/></span>
 </button>
}
