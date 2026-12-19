'use strict';
const ticket=document.querySelector('.ticket');
if(ticket){
  const $=key=>ticket.querySelector('[data-'+key+']');
  const action=$('accept'), decline=$('decline');
  const states={
    pending:['Awaiting reply','Owner','Incoming','Maya owns this case.','Leo needs to accept before Maya can sign off.'],
    accepted:['Accepted','Sent by','Owner','Leo owns this case.','He owes the customer an update by 9 AM, even if the fix is still pending.'],
    declined:['Needs review','Owner','Declined','Maya still owns this case.','Ask the lead to reroute it and confirm a new owner before 9 AM.']
  };
  const show=stage=>{
    const [status,first,second,owner,detail]=states[stage];
    ticket.dataset.stage=stage;
    for(const [field,value] of Object.entries({status,first,second,owner,detail}))$(field).textContent=value;
    decline.hidden=stage!=='pending';
    action.textContent=stage==='pending'?'Accept handover':'Reset example';
    action.focus({preventScroll:true});
  };
  action.addEventListener('click',()=>show(ticket.dataset.stage==='pending'?'accepted':'pending'));
  decline.addEventListener('click',()=>show('declined'));
  $('choices').hidden=false;
}
for(const button of document.querySelectorAll('[data-copy]')){
  button.hidden=false;
  button.addEventListener('click',async()=>{
    const area=document.getElementById(button.dataset.copy);
    const feedback=button.parentElement.querySelector('[role=status]');
    try{
      await navigator.clipboard.writeText(area.textContent);
      feedback.textContent='Copied to clipboard.';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(area);
      const selection=window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      feedback.textContent='Text selected. Use your device’s Copy command.';
    }
  });
}
