(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "edubridgeTutorWorkspaceV1";
  const ASSIGNMENT_KEY = "edubridge_assignment_demo_v1";
  const sampleAssignments = [
    {id:"A-101",title:"Responsive Portfolio Website",subject:"Web Development",deadline:"2026-12-08",budget:8000,status:"Open",proposals:[]},
    {id:"A-102",title:"Database Management System Project",subject:"Computer Science",deadline:"2026-12-12",budget:12000,status:"In Progress",proposals:[]},
    {id:"A-103",title:"Calculus Problem Set",subject:"Mathematics",deadline:"2026-12-04",budget:2500,status:"Submitted",proposals:[]},
    {id:"A-104",title:"Renewable Energy Research Summary",subject:"Research",deadline:"2026-11-28",budget:5000,status:"Completed",proposals:[]}
  ];
  function loadAssignments(){try{const saved=JSON.parse(localStorage.getItem(ASSIGNMENT_KEY));return Array.isArray(saved)?saved:sampleAssignments;}catch{return sampleAssignments;}}
  let marketplaceAssignments=loadAssignments();
  function saveAssignments(){localStorage.setItem(ASSIGNMENT_KEY,JSON.stringify(marketplaceAssignments));}
  const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } };
  const state = Object.assign({profile:{},courses:[],bids:[],sessions:[]},load());
  const save = () => localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
  const message = (id,text) => { $(id).textContent=text; };
  function renderProfile(){const p=state.profile;["name","subject","qualification","rate","bio"].forEach(k=>{if(p[k]!==undefined)$("tutor"+k[0].toUpperCase()+k.slice(1)).value=p[k];});const name=p.name||"Tutor Name";$('topTutorName').textContent=name;$('welcomeName').textContent=p.name||"Tutor";}
  function renderCourses(){const body=$("courseRows");body.innerHTML=state.courses.length?state.courses.map(c=>`<tr><td>${esc(c.title)}</td><td>${esc(c.subject)}</td><td>${money(c.price)}</td><td>${c.files.length?c.files.map(esc).join(", "):"—"}</td><td><button class="text-button" data-delete-course="${esc(c.id)}">Remove</button></td></tr>`).join(""):'<tr><td colspan="5" class="empty">No courses published yet.</td></tr>';$("courseCount").textContent=state.courses.length;}
  function renderAssignments(){marketplaceAssignments=loadAssignments();const open=marketplaceAssignments.filter(a=>a.status==="Open"||!a.status);const body=$("assignmentRows"),select=$("bidAssignment");body.innerHTML=open.length?open.map(a=>`<tr><td>${esc(a.title)}</td><td>${esc(a.subject)}</td><td>${esc(a.deadline)}</td><td>${money(a.budget)}</td><td><button class="text-button" data-select-assignment="${esc(a.id)}">Bid on task</button></td></tr>`).join(""):'<tr><td colspan="5" class="empty">There are no open assignments at the moment.</td></tr>';select.innerHTML='<option value="">Select an assignment</option>'+open.map(a=>`<option value="${esc(a.id)}">${esc(a.title)}</option>`).join("");$("assignmentCount").textContent=open.length;}
  function renderBids(){const body=$("bidRows");body.innerHTML=state.bids.length?state.bids.map(b=>`<tr><td>${esc(b.title)}</td><td>${money(b.amount)}</td><td>${esc(b.proposal)}</td><td>Submitted</td></tr>`).join(""):'<tr><td colspan="4" class="empty">No bids submitted yet.</td></tr>';$('bidCount').textContent=state.bids.length;}
  function renderSessions(){const body=$("sessionRows");body.innerHTML=state.sessions.length?state.sessions.map(s=>`<tr><td>${esc(s.student)}</td><td>${esc(s.topic)}</td><td>${esc(s.date)}</td><td>${esc(s.time)}</td><td>Scheduled</td></tr>`).join(""):'<tr><td colspan="5" class="empty">No sessions scheduled.</td></tr>';$('sessionCount').textContent=state.sessions.length;}
  $("profileForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);state.profile=Object.fromEntries(d.entries());save();renderProfile();message("profileMessage","Profile saved on this device.");});
  $("courseForm").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const d=new FormData(form),files=[...$("courseFiles").files];const allowed=/\.(pdf|doc|docx|mp4|webm|mov)$/i;if(files.some(f=>!allowed.test(f.name))){message("courseMessage","Use PDF, DOC, DOCX or video files only.");return;}state.courses.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title:d.get("title"),subject:d.get("subject"),price:d.get("price"),level:d.get("level"),description:d.get("description"),files:files.map(f=>f.name)});save();renderCourses();form.reset();message("courseMessage","Course saved on this device. File names are recorded; files are not uploaded to a server.");});
  $("courseRows").addEventListener("click",e=>{const b=e.target.closest("[data-delete-course]");if(!b)return;state.courses=state.courses.filter(c=>c.id!==b.dataset.deleteCourse);save();renderCourses();});
  $("assignmentRows").addEventListener("click",e=>{const b=e.target.closest("[data-select-assignment]");if(b){$("bidAssignment").value=b.dataset.selectAssignment;$("bidForm").scrollIntoView({behavior:"smooth",block:"center"});}});
  $("bidForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);marketplaceAssignments=loadAssignments();const assignment=marketplaceAssignments.find(a=>a.id===d.get("assignmentId")&&(a.status==="Open"||!a.status));if(!assignment){message("bidMessage","This assignment is no longer open.");renderAssignments();return;}const tutor=state.profile.name||"Tutor";const bid={tutor,rating:state.profile.rating||"New",price:Number(d.get("amount")),duration:"As agreed",message:d.get("proposal")};assignment.proposals=Array.isArray(assignment.proposals)?assignment.proposals:[];assignment.proposals.push(bid);saveAssignments();state.bids.push({title:assignment.title,amount:bid.price,proposal:bid.message});save();renderBids();renderAssignments();e.currentTarget.reset();message("bidMessage","Your proposal has been added to the assignment marketplace on this device.");});
  $("sessionForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(d.get("date")<new Date().toISOString().slice(0,10)){message("sessionMessage","Choose today or a future date.");return;}state.sessions.push(Object.fromEntries(d.entries()));save();renderSessions();e.currentTarget.reset();message("sessionMessage","Session added to your local schedule.");});
  const today=new Date().toISOString().slice(0,10);$('sessionForm').elements.date.min=today;
  renderProfile();renderCourses();renderAssignments();renderBids();renderSessions();
})();
