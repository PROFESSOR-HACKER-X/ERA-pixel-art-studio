const c=document.getElementById('board'),x=c.getContext('2d');let n=16,cells=[],tool='paint',painting=false,history=[];
function reset(){n=+document.getElementById('size').value;cells=Array(n*n).fill(null);history=[];draw();}
function draw(){const s=512/n;x.fillStyle='#0b1016';x.fillRect(0,0,512,512);
 cells.forEach((col,i)=>{if(col){x.fillStyle=col;x.fillRect((i%n)*s,Math.floor(i/n)*s,s,s);}});
 x.strokeStyle='rgba(138,151,165,.25)';x.lineWidth=1;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*s,0);x.lineTo(i*s,512);x.stroke();x.beginPath();x.moveTo(0,i*s);x.lineTo(512,i*s);x.stroke();}}
function pos(e){const r=c.getBoundingClientRect();const px=(e.clientX-r.left)/r.width*512,py=(e.clientY-r.top)/r.height*512;const cx=Math.floor(px/(512/n)),cy=Math.floor(py/(512/n));return (cx<0||cy<0||cx>=n||cy>=n)?-1:cy*n+cx;}
function flood(start,target){const from=cells[start];if(from===target)return;const stack=[start];while(stack.length){const i=stack.pop();if(cells[i]!==from)continue;cells[i]=target;const cx=i%n,cy=Math.floor(i/n);if(cx>0)stack.push(i-1);if(cx<n-1)stack.push(i+1);if(cy>0)stack.push(i-n);if(cy<n-1)stack.push(i+n);}}
function apply(i){if(i<0)return;const col=document.getElementById('color').value;
 if(tool==='fill')flood(i,col);else cells[i]=tool==='erase'?null:col;draw();}
c.addEventListener('pointerdown',e=>{history.push(cells.slice());if(history.length>60)history.shift();painting=true;c.setPointerCapture(e.pointerId);apply(pos(e));});
c.addEventListener('pointermove',e=>{if(painting&&tool!=='fill')apply(pos(e));});
c.addEventListener('pointerup',()=>painting=false);
function setTool(t){tool=t;['paint','fill','erase'].forEach(k=>document.getElementById(k+'Btn').className=k===t?'':'ghost');}
document.getElementById('paintBtn').onclick=()=>setTool('paint');
document.getElementById('fillBtn').onclick=()=>setTool('fill');
document.getElementById('eraseBtn').onclick=()=>setTool('erase');
document.getElementById('undoBtn').onclick=()=>{if(history.length){cells=history.pop();draw();}};
document.getElementById('clearBtn').onclick=()=>{history.push(cells.slice());cells=Array(n*n).fill(null);draw();};
document.getElementById('size').onchange=reset;
document.getElementById('exportBtn').onclick=()=>{const out=document.createElement('canvas');out.width=out.height=512;const o=out.getContext('2d');const s=512/n;o.fillStyle='#0b1016';o.fillRect(0,0,512,512);cells.forEach((col,i)=>{if(col){o.fillStyle=col;o.fillRect((i%n)*s,Math.floor(i/n)*s,s,s);}});const a=document.createElement('a');a.href=out.toDataURL('image/png');a.download='era-pixel-art.png';a.click();};
reset();
