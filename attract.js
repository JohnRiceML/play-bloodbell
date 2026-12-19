// Title-only arcade playback. The movie has its own audio and never changes the saved mute setting.
window.createAttractMode = function(video, effects, isMuted) {
  const idleMs=20000;
  let deadline=0, pending=null, showing=false, failed=false;
  const layer=video.parentElement;

  function stop() {
    deadline=0;
    if(!pending)return false;
    pending=null;
    video.pause();
    layer.classList.remove('playing');
    if(showing)effects.mute(document.hidden||isMuted());
    const consumed=showing;
    showing=false;
    return consumed;
  }

  function start(manual=false) {
    if(pending||document.hidden)return;
    const request=pending={manual,expires:performance.now()+12000};
    if(!video.src)video.src=video.dataset.src;
    else if(video.error)video.load();
    video.currentTime=0;
    video.volume=.75;
    video.muted=isMuted()||(!manual&&!navigator.userActivation?.hasBeenActive);
    async function play() {
      try {
        await video.play();
      } catch(err) {
        if(pending!==request)return;
        if(err.name==='NotAllowedError'&&!video.muted){
          video.muted=true;
          return play();
        }
        failed=true;
        stop();
      }
    }
    play();
  }

  video.addEventListener('playing',()=>{
    if(!pending||video.paused||document.hidden)return;
    if(!showing){
      effects.mute(true);
      showing=true;
      layer.classList.add('playing');
    }
    pending.expires=0;
  });
  video.addEventListener('waiting',()=>{
    if(pending)pending.expires=performance.now()+12000;
  });
  video.addEventListener('ended',stop);
  video.addEventListener('error',()=>{failed=true;stop()});

  function update(now,onTitle,paused) {
    if(!onTitle||document.hidden){stop();return}
    if(pending){
      if(pending.expires&&now>=pending.expires)stop();
      return;
    }
    if(paused||failed){deadline=0;return}
    if(!deadline)deadline=now+idleMs;
    if(now>=deadline)start();
  }

  function input(motion=false) {
    // Moving the cursor off the play button should not dismiss a manually started movie.
    if(motion&&pending?.manual)return true;
    return stop();
  }
  return {start,update,input,stop,get showing(){return showing}};
};
