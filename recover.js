// A failed promise must not lock a plate out of the rest of the walk.
// Retry a single extra burst for transient trouble, then wait for a real
// network/foreground event. Keep in-flight requests deduplicated.
const stranded=new WeakMap(),deferredOnce=new Set();
function retryFailedPlates(){
  if(document.hidden||navigator.onLine===false)return;
  for(const name of failures.splice(0)){
    loads.delete(name);
    request(name);
  }
}
window.addEventListener('online',retryFailedPlates);
document.addEventListener('visibilitychange',retryFailedPlates);
