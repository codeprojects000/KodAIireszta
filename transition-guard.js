'use strict';
// Register before the first rendering opportunity; skipped native transitions are normal.
for(const name of ['pageswap','pagereveal'])addEventListener(name,event=>{
 const transition=event.viewTransition;if(!transition)return;
 transition.ready.catch(()=>{});
 transition.finished.catch(()=>{});
 transition.updateCallbackDone?.catch(()=>{});
});
