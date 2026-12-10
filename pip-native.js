/* Native Ask Pip: replaces the iframe. Loaded after the main inline script. */
(function(){
  C.worker="https://misty-dream-be18.tutran10032003.workers.dev/";
  const page=document.getElementById("page-pip");
  if(!page)return;

  page.innerHTML=
    '<div class="pip-shell"><div class="pip-art" id="pip-art" aria-hidden="true"></div>'+
    '<section class="card pip-chat" id="tour-box-pip"><header class="pip-top"><h1 class="f">Ask Pip</h1>'+
    '<p>Your Rodent Watch assistant. Ask about today\'s boards, thresholds or how to use the dashboard.</p></header>'+
    '<div class="pip-msgs" id="pip-msgs" aria-live="polite"></div>'+
    '<div class="pip-chips" id="pip-chips">'+
    '<button type="button">What should we do today?</button>'+
    '<button type="button">Why is the top board at that level?</button>'+
    '<button type="button">How do I use this dashboard?</button>'+
    '<button type="button">What does P90 mean?</button></div>'+
    '<form class="pip-form" id="pip-form"><input id="pip-in" placeholder="Ask Pip a question…" autocomplete="off" aria-label="Ask Pip">'+
    '<button class="btn" type="submit">Send ↗</button></form></section></div>';

  const mascot=document.querySelector(".side-mascot-top");
  if(mascot){
    const c=mascot.cloneNode(true);
    c.setAttribute("class","pip-big");
    $("pip-art").appendChild(c);
  }

  const msgs=$("pip-msgs");
  const add=(t,c)=>{
    const d=document.createElement("div");
    d.className="pip-msg "+c;
    d.textContent=t;
    msgs.appendChild(d);
    msgs.scrollTop=msgs.scrollHeight;
    return d;
  };

  const SYS="You are Pip, a friendly mouse guide inside Rodent Watch, a decision-support dashboard for the Head of Pest Control Operations in a fictional NYC pest-control service. Use ONLY the numbers in CONTEXT and never invent figures. Complaints are NYC 311 reports, not a count of rats. There are shared city-wide crews, not crews per board. You explain; a person decides, and you never say crews were dispatched. If asked something outside this data (individual staff, health risk, other cities, predictions of future complaints) say it is out of scope. Dashboard guide: Overview = brief, KPIs, mini charts and map; Complaint Analytics = historical charts that filter each other when clicked; Board Monitoring = map of 59 Community Boards coloured by live 7-day count vs P90, pick an area to see the table; Response Planning = bars of the 8 monitored boards against P75 and P90 markers; Reset Data reloads live data and clears filters. Policy: level is High if the 7-day count is at or above the board's P90, Medium if at or above P75, otherwise Watch; a forecast max under 10C lowers one level; sheet notes RAISE or LOWER move one level; conflicting notes need manual review; ranking is level, then count/P90, then sensitive sites, then inspection days. Answer in the user's language in under 120 words.";

  async function ask(q){
    add(q,"u");
    const w=add("Thinking…","p");
    const D=S.dec;
    const ctx={
      latest311Record:S.meta&&S.meta.last,
      window7dEndsOn:S.meta&&S.meta.end,
      forecastMaxC:S.T,
      errors:S.errs,
      sharedCrews:D&&D.crews,
      crewsProposed:D&&D.used,
      boards:D&&D.rows.map(r=>({
        board:r.id,count7d:r.c,p75:r.p75,p90:r.p90,
        baseLevel:LV[r.base],finalLevel:LV[r.lv],
        crewProposed:r.crew,note:r.note,why:r.why
      })),
      activeFilters:S.f
    };
    try{
      const r=await fetch(C.worker,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          systemInstruction:{parts:[{text:SYS}]},
          contents:[{role:"user",parts:[{text:"CONTEXT: "+JSON.stringify(ctx)+"\nQUESTION: "+q}]}],
          generationConfig:{maxOutputTokens:500,temperature:.3}
        })
      });
      const j=await r.json();
      if(!r.ok)throw Error((j.error&&j.error.message)||("HTTP "+r.status));
      const answer=j.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("");
      if(!answer)throw Error("The AI returned an empty response.");
      w.textContent=answer;
    }catch(e){
      w.textContent="I could not reach my AI brain ("+e.message+"). The dashboard numbers still work.";
    }
    msgs.scrollTop=msgs.scrollHeight;
  }

  $("pip-form").addEventListener("submit",e=>{
    e.preventDefault();
    const v=$("pip-in").value.trim();
    if(v){$("pip-in").value="";ask(v);}
  });
  document.querySelectorAll("#pip-chips button").forEach(b=>b.addEventListener("click",()=>ask(b.textContent)));
  add("Hi! I'm Pip. Ask me about today's priorities, why a board is at its level, or how to use this dashboard.","p");
})();
